// Unifesp 2020, 2º dia (UFSP1901): as 20 discursivas do caderno oficial, com
// respostas-modelo escritas e calculadas do zero. A questão 1 já existia, só
// com o item a parafraseado; mantém o id antigo para não perder as tentativas.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unifesp/2020/2dia/unifesp2020_2dia_prova.pdf';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unifesp-2020/q${String(n).padStart(2, '0')}.webp`), alt }];
const base = { board: 'Unifesp', year: 2020, sourceUrl: SRC } as const;

export const unifesp2020Discursive: DiscursiveQuestion[] = [
  {
    ...base, id: 'disc_unifesp_bio_2020', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Sargaço no Caribe: eutrofização e pirâmide de biomassa',
    prompt: 'As águas cristalinas do Caribe foram manchadas por uma invasão de sargaço, algas marrons que formam grandes ilhas flutuantes consideradas ecossistemas, onde se alimentam peixes, caranguejos e aves. O principal fator que contribui para a formação dessas ilhas de sargaço é a produção agrícola, com o uso de fertilizantes na região do Rio Amazonas. Os fertilizantes são arrastados pelas chuvas para o rio e chegam ao Oceano Atlântico. Em junho de 2018 a biomassa de sargaço atingiu mais de 20 milhões de toneladas. (“Agricultura na Amazônia ‘alimenta’ formação de mancha gigante de algas marrons”. https://oglobo.globo.com, 03.08.2019. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Como é denominado o fenômeno decorrente do lançamento de fertilizantes no Oceano Atlântico, que contribui para a formação das ilhas de sargaço? Considere que em uma ilha de sargaço se alimentam uma espécie de peixe e uma espécie de ave. Esquematize uma pirâmide ecológica de biomassa que represente essa cadeia alimentar, indicando nessa pirâmide os organismos que a compõem. Se responder por texto, descreva os degraus da base ao topo.' },
      { letter: 'b', prompt: 'A qual tipo de produtividade primária correspondem as 20 milhões de toneladas de biomassa de sargaço? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: eutrofização: os nutrientes dos fertilizantes (nitrato, fosfato) fazem as algas se multiplicarem. Pirâmide com degraus cada vez menores: base larga, sargaço (produtor); meio, peixe (consumidor primário); topo, ave (consumidor secundário).',
      'Item b: produtividade primária líquida. A alga usa na própria respiração parte da matéria orgânica que produz na fotossíntese (produtividade bruta); a biomassa medida é o que restou e ficou acumulado: PPL = PPB – respiração.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2020_q02', topicId: 'bio_biotecnologia', subject: 'Biologia',
    topic: 'Células-tronco: microRNA, pluripotência e iPS',
    prompt: 'Em células-tronco embrionárias (CTEs), o potencial de pluripotência pode variar entre as células oriundas de um mesmo embrião. À medida que o embrião se desenvolve, as células-tronco alteram a quantidade de determinados microRNAs, pequenas moléculas de RNA que apresentam uma sequência de nucleotídeos complementar à de um RNA mensageiro. Os microRNAs degradam ou impedem a tradução dos RNAs mensageiros a que se associam e, dessa forma, contribuem para a manutenção da pluripotência das CTEs. O entendimento desses mecanismos de regulação da pluripotência pode auxiliar as pesquisas com as CTEs e também com as células-tronco pluripotentes induzidas (iPS), obtidas a partir de células adultas de pacientes, modificadas em laboratório. (“Novos mecanismos que regulam a pluripotência em células-tronco embrionárias são desvendados”. www.portaldaenfermagem.com.br, 18.08.2019. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Qual é a sequência de bases nitrogenadas no microRNA que se liga à sequência de bases CAGU de um RNA mensageiro? Cite outra molécula de RNA que pode se ligar ao RNA mensageiro.' },
      { letter: 'b', prompt: 'No que consiste a pluripotência das CTEs? Qual a vantagem do uso de células iPS na formação de tecidos para transplantes?' },
    ],
    modelAnswer: [
      'Item a: GUCA (C com G, A com U, G com C, U com A). O RNA transportador, cujo anticódon se liga ao códon do RNAm na tradução; o RNA ribossômico também é aceitável.',
      'Item b: é a capacidade de se diferenciar em qualquer tipo de célula dos tecidos do corpo. As iPS são feitas com células do próprio paciente: o tecido formado tem o mesmo material genético e as mesmas proteínas de superfície, o que evita a rejeição pelo sistema imune. Também dispensa o uso de embriões.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2020_q03', topicId: 'bio_fisio_vegetal', subject: 'Biologia',
    topic: 'Toco de árvore vivo: estômatos, xilema e floema',
    prompt: 'Dois ecólogos viram um toco de árvore que, à primeira vista, parecia estar morto, porém, notaram que ele estava vivo. Intrigados, os cientistas instalaram no toco e em uma árvore ao lado instrumentos para medir o fluxo de água. Os resultados mostraram que o funcionamento das duas plantas estava intimamente interligado. Nos dias de sol, a árvore absorvia água do solo, enquanto o toco permanecia dormente. À noite, era o toco que se hidratava, e a árvore não absorvia mais água. Ao que tudo indica, a fusão de várias raízes criou um verdadeiro sistema de encanamento compartilhado no solo daquela floresta. (A. J. Oliveira. “O toco de árvore que se recusa a morrer”. https://super.abril.com.br, 29.07.2019. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Durante a noite, como se apresentavam os ostíolos dos estômatos nas folhas da árvore? Qual a consequência desse comportamento dos ostíolos em relação ao fluxo de dióxido de carbono da atmosfera para o mesófilo?' },
      { letter: 'b', prompt: 'Em qual tecido vegetal os ecólogos mediram o fluxo de água presente no toco e na árvore? Por que somente a hidratação não justifica o toco estar vivo?' },
    ],
    modelAnswer: [
      'Item a: fechados. Sem transpiração, a árvore deixou de puxar água do solo. Com os ostíolos fechados, a entrada de CO₂ da atmosfera para o mesófilo é interrompida ou muito reduzida.',
      'Item b: no xilema (lenho), que conduz a seiva bruta. As células do toco também precisam de matéria orgânica para a respiração celular e a produção de ATP. Sem folhas, ele não faz fotossíntese: precisa receber açúcares da árvore vizinha, pela seiva elaborada do floema das raízes fundidas.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2020_q04', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Chip wireless e paralisia: neurônios motores e arco reflexo',
    prompt: 'Pesquisadores conseguiram fazer com que macacos que sofriam de paralisia em uma das pernas, devido a lesões na espinha, pudessem retomar o movimento com o uso de um dispositivo wireless implantado no cérebro. Os macacos tiveram chips implantados nas partes do cérebro que controlam o movimento. Os chips detectam os impulsos elétricos com as instruções para mexer a perna e enviam os dados para um computador sobre a cabeça dos macacos. O computador decifra as mensagens e envia as instruções em modo wireless para receptores, adaptados à coluna, que estimulam os nervos correspondentes por meio de sinais elétricos. A transferência de informações em modo wireless ocorre sempre em um único sentido. (Janus Gallagher. “Tecnologia wi-fi ajuda a reverter paralisia em macacos”, 10.11.2016. www.bbc.com. Adaptado.)',
    figures: fig(4, 'Macaco com computador na cabeça que envia sinais sem fio a receptores na coluna, abaixo da parte lesionada da medula, até o músculo da perna'),
    subItems: [
      { letter: 'a', prompt: 'Que células interagem com os chips implantados no cérebro dos macacos? Como se denominam os nervos que conectam a medula espinhal às células musculares que movimentam a perna dos macacos?' },
      { letter: 'b', prompt: 'Ao espetar com um alfinete a perna que sofre paralisia, há reação de afastamento repentino da perna, porém os macacos não sentem que foram espetados. Qual o papel da medula espinhal nesse afastamento repentino? Por que a transferência de informações em modo wireless não permite que os macacos sintam que essa perna foi espetada pelo alfinete?' },
    ],
    modelAnswer: [
      'Item a: os neurônios do córtex motor. Os nervos são os motores (eferentes), ramos dos nervos espinais.',
      'Item b: a medula é o centro do arco reflexo: recebe o impulso do neurônio sensitivo e o passa ao neurônio motor, que contrai o músculo sem depender do cérebro. A transmissão wireless só leva informação do cérebro para a perna. A sensação exige o caminho inverso, da perna ao cérebro, e esse está interrompido na lesão.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2020_q05', topicId: 'bio_evolucao', subject: 'Biologia',
    topic: 'Klebsiella pneumoniae: bactéria oportunista e seleção natural',
    prompt: 'A Klebsiella pneumoniae é uma bactéria oportunista de um grupo que está entre os microrganismos que mais causam infecções hospitalares e que mais têm desenvolvido resistência a antibióticos nos últimos anos. Outro microrganismo desse grupo é a Klebsiella pneumoniae carbapenemase, uma superbactéria. Pesquisadores analisaram K. pneumoniae presentes na urina de 48 pessoas diagnosticadas com infecção urinária. Em duas pessoas as bactérias apresentaram um fenótipo de virulência, conhecido como hipermucoviscosidade, em que as bactérias produzem grande quantidade de um biofilme espesso e viscoso, que adere as bactérias ao epitélio da bexiga e as protegem, tornando dificílima sua eliminação. (Karina Toledo. “Bactérias multirresistentes são identificadas fora de ambiente hospitalar”. http://agencia.fapesp.br, 21.08.2019. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'A qual gênero pertence a superbactéria Klebsiella pneumoniae carbapenemase? Cite uma característica exclusiva das bactérias que as integra ao Reino Monera.' },
      { letter: 'b', prompt: 'O que é uma bactéria oportunista? Do ponto de vista evolutivo e devido ao tratamento com antibióticos, como o fenótipo hipermucoviscosidade pode se tornar predominante ao longo do tempo?' },
    ],
    modelAnswer: [
      'Item a: Klebsiella. São procariontes: o DNA fica disperso no citoplasma (nucleoide), sem carioteca nem organelas membranosas.',
      'Item b: é a que normalmente convive com o organismo ou o ambiente sem causar doença e provoca infecção quando a defesa da pessoa está baixa. O antibiótico elimina as bactérias sem o biofilme e seleciona as que já o produzem, protegidas por ele. Elas sobrevivem, se reproduzem e transmitem os genes, e a proporção delas aumenta: seleção natural. O antibiótico seleciona a característica, não a cria.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2020_q06', topicId: 'qui_gases', subject: 'Química',
    topic: 'Gases medicinais: princípio de Avogadro',
    prompt: 'Os gases medicinais são utilizados em hospitais, clínicas de saúde ou outros locais de interesse à saúde, bem como em tratamentos domiciliares de pacientes. Considere a composição de quatro gases medicinais, acondicionados separadamente em quatro cilindros, todos a 280 kPa, 100 L e 20 ºC. Cilindro I: oxigênio, O₂. Cilindro II: ar sintético, N₂ = 79% e O₂ = 21% (porcentagens em volume). Cilindro III: óxido nitroso, N₂O. Cilindro IV: dióxido de carbono, CO₂.',
    subItems: [
      { letter: 'a', prompt: 'Identifique, entre os gases medicinais citados, aquele que é constituído por uma substância química simples e aquele que gera uma solução aquosa ácida ao ser borbulhado em água destilada.' },
      { letter: 'b', prompt: 'Baseando-se no princípio de Avogadro, determine as seguintes proporções: (1) número de moléculas no cilindro I : no cilindro II : no cilindro III : no cilindro IV; (2) número de átomos de oxigênio no cilindro II : número de átomos de oxigênio no cilindro III.' },
    ],
    modelAnswer: [
      'Item a: substância simples: oxigênio, O₂ (o ar sintético é mistura). Solução ácida: dióxido de carbono: CO₂ + H₂O ⇌ H⁺ + HCO₃⁻.',
      'Item b: (1) volumes iguais, na mesma pressão e temperatura, têm o mesmo número de moléculas: 1 : 1 : 1 : 1. (2) em 100 moléculas do cilindro II há 21 de O₂, com 42 átomos de O; em 100 de N₂O há 100 átomos de O. Proporção 42 : 100 = 21 : 50.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2020_q07', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Leite de magnésia: ligações, neutralização e massa do sal hidratado',
    prompt: 'O leite de magnésia é uma suspensão aquosa. Determinada embalagem desse produto mostra a seguinte composição: cada 15 mL contém hidróxido de magnésio (1.282,50 mg), hipoclorito de sódio e água purificada. Um grupo de estudantes resolveu utilizar uma amostra desse leite de magnésia, que se encontrava com data de validade expirada para ingestão humana, a fim de obter sulfato de magnésio hepta-hidratado, a ser utilizado em laboratório escolar como reagente para testes qualitativos. Procedimento: 68,2 mL de leite de magnésia (5,83 g de hidróxido de magnésio). Etapa 1: adição de água e filtração, que separa a solução de hipoclorito de sódio (descarte) do Mg(OH)₂(s). Etapa 2: adição de ácido sulfúrico até dissolução completa do sólido, que forma MgSO₄(aq). Etapa 3: exposição ao sol, que forma MgSO₄·7H₂O(s). Massas molares (g/mol): H = 1; O = 16; Mg = 24,3; S = 32.',
    figures: fig(7, 'Fluxograma das três etapas, do leite de magnésia ao sulfato de magnésio hepta-hidratado'),
    subItems: [
      { letter: 'a', prompt: 'Represente, por meio de fórmula, as ligações químicas presentes no hidróxido de magnésio, Mg(OH)₂. Cite o nome do método de separação de misturas empregado pelos estudantes na última etapa do procedimento.' },
      { letter: 'b', prompt: 'Escreva a equação da reação química que ocorre na etapa 2. Calcule a massa de sulfato de magnésio hepta-hidratado obtida pelos estudantes, admitindo que o rendimento foi de 100%.' },
    ],
    modelAnswer: [
      'Item a: [H–O]⁻ Mg²⁺ [O–H]⁻: ligação iônica entre Mg²⁺ e cada OH⁻, e covalente entre O e H dentro de cada OH⁻. Última etapa: evaporação do solvente (cristalização).',
      'Item b: Mg(OH)₂ + H₂SO₄ → MgSO₄ + 2 H₂O. n = 5,83/58,3 = 0,100 mol de Mg(OH)₂, que forma 0,100 mol de sal. Massa molar de MgSO₄·7H₂O = 120,3 + 126 = 246,3 g/mol. Massa: ≈ 24,6 g.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2020_q08', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Suco de limão: concentração, diluição e pH',
    prompt: 'Considere as seguintes características de um suco de limão fresco: pH = 2; teor de vitamina C (ácido ascórbico, C₆H₈O₆) = 80 mg/100 mL. Uma limonada foi preparada com a diluição de um copo (200 mL) desse suco em água, até completar o volume de 2 litros. Massas molares (g/mol): H = 1; C = 12; O = 16.',
    subItems: [
      { letter: 'a', prompt: 'Calcule a concentração de vitamina C no suco de limão fresco, em % (m/V) e em mol/L.' },
      { letter: 'b', prompt: 'Calcule a concentração de íons H⁺(aq) no suco de limão fresco. Determine o pH da limonada preparada com esse suco.' },
    ],
    modelAnswer: [
      'Item a: 80 mg = 0,080 g em 100 mL: 0,08% (m/V). Em 1 L há 0,80 g; massa molar 176 g/mol: 0,80/176 ≈ 4,5 × 10⁻³ mol/L.',
      'Item b: pH = 2: [H⁺] = 10⁻² mol/L. A diluição de 200 mL para 2.000 mL é de 10 vezes: [H⁺] = 10⁻³ mol/L, e pH = 3. (Considera-se só a diluição do H⁺ já presente, sem nova ionização dos ácidos fracos do suco.)',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2020_q09', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Iodeto radioativo: equilíbrio de solubilidade dinâmico',
    prompt: 'Considere o experimento: uma porção de iodeto de sódio sólido, radioativo, cujo ânion ¹³¹I⁻ é radioativo, foi adicionada a uma solução aquosa saturada, sem corpo de fundo, de iodeto de sódio (NaI) não radioativo, formando uma solução saturada com corpo de fundo. Após algum tempo, a mistura foi filtrada e a intensidade da radiação foi verificada no sólido retido no filtro e na solução saturada. Foi constatado que a solução saturada, inicialmente não radioativa, tornou-se radioativa, e que o sólido apresentou menor intensidade de radiação do que apresentava antes de ser adicionado à solução. Número atômico do I = 53.',
    subItems: [
      { letter: 'a', prompt: 'Calcule o número de nêutrons e de elétrons do ânion ¹³¹I⁻.' },
      { letter: 'b', prompt: 'Escreva a equação química que representa o equilíbrio de solubilidade do iodeto de sódio em água. Baseando-se no conceito de equilíbrio químico e no comportamento das espécies químicas em nível microscópico, justifique por que a radioatividade do sólido diminuiu e a solução saturada tornou-se radioativa.' },
    ],
    modelAnswer: [
      'Item a: nêutrons: 131 – 53 = 78. Elétrons: 53 + 1 = 54.',
      'Item b: NaI(s) ⇌ Na⁺(aq) + I⁻(aq). O equilíbrio é dinâmico: a dissolução e a precipitação continuam, com a mesma velocidade. Íons ¹³¹I⁻ do sólido passam para a solução, e íons I⁻ não radioativos da solução passam para o sólido. As quantidades de sólido e de sal dissolvido não mudam, mas os íons radioativos se distribuem entre os dois.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2020_q10', topicId: 'qui_organica_reacoes', subject: 'Química',
    topic: 'Lactato de mentila: esterificação e solubilidade',
    prompt: 'O lactato de mentila é um éster utilizado em cremes cosméticos para a pele, com a finalidade de dar sensação de refrescância após a aplicação. Esse éster é obtido pela reação entre mentol e ácido láctico, cujas fórmulas estruturais estão representadas na figura. O mentol é um anel de seis carbonos com grupos –CH₃, –OH e –CH(CH₃)₂; o ácido láctico é CH₃–CH(OH)–COOH.',
    figures: fig(10, 'Fórmulas estruturais do mentol e do ácido láctico'),
    subItems: [
      { letter: 'a', prompt: 'Cite o nome da função orgânica comum ao mentol e ao ácido láctico. Indique, na estrutura do ácido láctico, o átomo de carbono assimétrico.' },
      { letter: 'b', prompt: 'Utilizando fórmulas estruturais, escreva a equação química que representa a formação do lactato de mentila a partir do mentol e do ácido láctico. Analisando a estrutura do lactato de mentila, justifique por que esse éster apresenta baixa solubilidade em água.' },
    ],
    modelAnswer: [
      'Item a: álcool (–OH ligado a carbono saturado). O carbono assimétrico é o central, CH: está ligado a quatro grupos diferentes: H, OH, CH₃ e COOH.',
      'Item b: CH₃–CH(OH)–COOH + HO–(C₁₀H₁₉) ⇌ CH₃–CH(OH)–COO–(C₁₀H₁₉) + H₂O, em que C₁₀H₁₉ é o anel do mentol com os grupos metil e isopropil, ligado ao O do éster pelo carbono que tinha o –OH. O éster tem uma parte apolar grande, a cadeia de 10 carbonos do mentol, que não interage bem com a água; as poucas ligações de hidrogênio do –OH e do éster não compensam.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2020_q11', topicId: 'fis_dinamica_impulsiva', subject: 'Física',
    topic: 'Foguete monitorado por radar: velocidade e desacoplamento',
    prompt: 'Um foguete de massa M partiu do repouso da posição A, no solo horizontal, e subiu verticalmente, monitorado por um radar que o seguiu durante determinado trecho de seu percurso, mantendo-se sempre apontado para ele. A figura 1 mostra o foguete na posição B, a 8.500 m de altura, com a linha que liga o radar a ele inclinada de um ângulo α = 1 rad em relação à horizontal. Para acompanhar o foguete no trecho AB, o radar girou ao redor de um eixo horizontal que passa por ele, com velocidade angular média ω(méd) = 0,02 rad/s. Um pouco mais tarde, ao passar pela posição C, com velocidade de 4.600 km/h, o primeiro estágio do foguete (de cor azul, nas figuras), de massa M/3, desacoplou-se do restante do veículo. Imediatamente após o desacoplamento, devido à ação de forças internas, a velocidade escalar do primeiro estágio foi reduzida a 3.000 km/h, na mesma direção e sentido da velocidade do foguete no trecho AB, conforme mostra a figura 2. Considerando a massa total do foguete (M) constante, calcule:',
    figures: fig(11, 'Figura 1: radar que segue o foguete de A até B, a 8.500 m de altura. Figura 2: foguete em C a 4.600 km/h e, depois, os dois estágios separados'),
    subItems: [
      { letter: 'a', prompt: 'a velocidade escalar média do foguete, em m/s, no trecho AB de sua subida vertical.' },
      { letter: 'b', prompt: 'a velocidade escalar instantânea v_C do foguete, em m/s, sem o primeiro estágio, imediatamente após o desacoplamento ocorrido na posição C.' },
    ],
    modelAnswer: [
      'Item a: o radar girou 1 rad: Δt = 1/0,02 = 50 s, o mesmo tempo da subida. v = 8.500/50 = 170 m/s.',
      'Item b: as forças do desacoplamento são internas, e a quantidade de movimento se conserva: M × 4.600 = (M/3) × 3.000 + (2M/3) × v_C. Então 13.800 = 3.000 + 2v_C, e v_C = 5.400 km/h = 1.500 m/s.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2020_q12', topicId: 'fis_estatica', subject: 'Física',
    topic: 'Densidade de uma coroa: empuxo e dinamômetro',
    prompt: 'Para determinar a densidade de uma coroa metálica maciça, foi realizado um experimento em que ela foi pendurada em um dinamômetro ideal por dois modos diferentes: um no ar e outro totalmente imersa na água em equilíbrio contida em um recipiente, de acordo com as figuras 1 e 2, respectivamente. Na primeira situação, o dinamômetro indicou 8,0 N e, na segunda situação, indicou 7,6 N. Sabendo que a densidade da água é 10³ kg/m³ e adotando g = 10 m/s²,',
    figures: fig(12, 'Coroa pendurada em um dinamômetro: no ar, 8,0 N; imersa na água, 7,6 N'),
    subItems: [
      { letter: 'a', prompt: 'represente as forças que agem na coroa na situação da figura 2 e calcule a massa dessa coroa, em kg. Se responder por texto, descreva direção e sentido de cada força.' },
      { letter: 'b', prompt: 'calcule a densidade, em kg/m³, dessa coroa.' },
    ],
    modelAnswer: [
      'Item a: todas verticais: peso (8,0 N), para baixo; tração do fio (7,6 N) e empuxo da água, para cima. No ar, o dinamômetro indica o peso: m = 8,0/10 = 0,80 kg.',
      'Item b: empuxo: E = 8,0 – 7,6 = 0,4 N = d(água)·V·g, logo V = 0,4/(10³ × 10) = 4 × 10⁻⁵ m³. d = 0,80/(4 × 10⁻⁵) = 2 × 10⁴ kg/m³.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2020_q13', topicId: 'fis_optica_geometrica', subject: 'Física',
    topic: 'Espelho côncavo: imagem, movimento e distância focal',
    prompt: 'Um objeto linear é colocado verticalmente em repouso sobre o eixo principal de um espelho esférico côncavo E de centro de curvatura C, foco principal F e vértice V. Nessa situação, esse espelho forma uma imagem real, invertida e quatro vezes maior do que o objeto. Na figura, o objeto está entre C e F, a 12 cm de C, e a imagem está além de C, a 48 cm dele. Em seguida, o objeto é movimentado horizontalmente, com velocidade escalar média V_OB até o ponto C, onde é novamente mantido em repouso; simultaneamente, sua imagem movimentou-se com velocidade escalar média V_IM até sua nova posição final. Calcule:',
    figures: fig(13, 'Espelho côncavo com objeto a 12 cm do centro C, do lado do foco, e imagem invertida quatro vezes maior a 48 cm de C, do outro lado'),
    subItems: [
      { letter: 'a', prompt: 'o valor absoluto da razão V_IM/V_OB.' },
      { letter: 'b', prompt: 'a distância focal, em cm, desse espelho.' },
    ],
    modelAnswer: [
      'Item a: com o objeto em C, a imagem também se forma em C. No mesmo intervalo de tempo, o objeto percorre 12 cm e a imagem, 48 cm: razão = 48/12 = 4.',
      'Item b: sendo R = CV: p = R – 12 e p′ = R + 48. A imagem é quatro vezes maior: p′ = 4p. R + 48 = 4(R – 12), logo R = 32 cm e f = R/2 = 16 cm. Conferência: 1/20 + 1/80 = 1/16.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2020_q14', topicId: 'fis_ondas_fundamentos', subject: 'Física',
    topic: 'Pulsos em uma corda: movimento dos pontos e velocidade',
    prompt: 'Uma corda elástica homogênea tem uma de suas extremidades fixa em uma parede e a outra é segurada por uma pessoa. A partir do repouso, com a corda esticada na horizontal, a pessoa inicia, com sua mão, um movimento oscilatório vertical com frequência constante, gerando pulsos que se propagam pela corda. Após 2 s do início das oscilações, a configuração da corda encontra-se como mostra a figura: a onda tem quatro cristas e três vales, e 4,8 m é a distância horizontal entre a primeira crista e o segundo vale. P está em um trecho entre um vale e a crista à direita dele; Q, em uma crista; R, em um trecho entre uma crista e o vale à direita dela; S, no trecho reto que a onda ainda não alcançou. Sabendo que os pulsos gerados na corda estão se propagando para a direita com velocidade escalar constante:',
    figures: fig(14, 'Onda em uma corda com quatro cristas e três vales, pontos P, Q, R e S marcados e distância de 4,8 m entre a primeira crista e o segundo vale'),
    subItems: [
      { letter: 'a', prompt: 'copie a figura da corda e represente com setas para cima (↑), para baixo (↓), para direita (→) ou para esquerda (←) a velocidade vetorial instantânea dos pontos da corda P, Q, R e S indicados, no instante representado na figura. Caso a velocidade de algum deles seja nula, escreva v = 0.' },
      { letter: 'b', prompt: 'calcule a velocidade de propagação, em m/s, da onda nessa corda.' },
    ],
    modelAnswer: [
      'Item a: os pontos da corda só se movem na vertical. P: ↓, porque o vale à esquerda dele está chegando. Q: v = 0, porque está em uma crista, no extremo da oscilação. R: ↑, porque a crista à esquerda dele está chegando. S: v = 0, porque a onda ainda não chegou.',
      'Item b: 4,8 m são 1,5 comprimento de onda: λ = 3,2 m. Em 2 s, a mão gerou quatro cristas e três vales: 3,5 comprimentos de onda, ou 3,5 × 3,2 = 11,2 m. v = 11,2/2 = 5,6 m/s.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2020_q15', topicId: 'fis_eletromagnetismo', subject: 'Física',
    topic: 'Balança eletromagnética: força sobre a barra',
    prompt: 'A figura representa uma balança eletromagnética utilizada para determinar a massa M do objeto preso a ela. Essa balança é constituída por um gerador ideal cuja tensão U pode ser ajustada, por um resistor ôhmico de resistência R = 40 Ω e por uma barra condutora AC, de massa e resistência elétrica desprezíveis, conectada ao gerador por fios ideais. A barra AC mede 50 cm e está totalmente imersa em um campo magnético uniforme de intensidade B = 1,6 T, perpendicular à barra e ao plano desta folha e apontado para dentro dela. O objeto, cuja massa pretende-se determinar, está preso por um fio isolante e de massa desprezível no centro da barra AC. Adotando g = 10 m/s² e considerando que, para manter o objeto preso à balança em repouso, será necessário ajustar a tensão do gerador para U = 200 V, calcule, quando a balança estiver em funcionamento,',
    figures: fig(15, 'Circuito com resistor R, gerador U e barra horizontal AC em campo magnético que entra na folha, com o objeto M pendurado na barra'),
    subItems: [
      { letter: 'a', prompt: 'a diferença de potencial, em V, nos terminais do resistor de 40 Ω e a potência dissipada por ele, em W.' },
      { letter: 'b', prompt: 'a intensidade da corrente elétrica, em ampères, que atravessa a barra AC e a massa M, em kg, do objeto preso a balança.' },
    ],
    modelAnswer: [
      'Item a: gerador, fios e barra não têm resistência: toda a tensão fica no resistor, 200 V. P = U²/R = 200²/40 = 1.000 W.',
      'Item b: i = 200/40 = 5 A, a mesma na barra, que está em série. A força magnética, vertical para cima, equilibra o peso: B·i·L = M·g. 1,6 × 5 × 0,50 = 4 N, logo M = 4/10 = 0,4 kg.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2020_q16', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Pan de Lima: pontuação, mediana, moda e desvio padrão',
    prompt: 'A tabela indica o quadro de medalhas dos seis países primeiros colocados nos jogos Pan-Americanos realizados na cidade de Lima, que terminaram em agosto de 2019. Essa edição marcou a conquista do maior número de medalhas pelo Brasil, desde sua primeira participação nos jogos. Quadro (ouro; prata; bronze; total). 1º Estados Unidos: 120; 88; 85; 293. 2º Brasil: 55; 45; 71; 171. 3º México: 37; 36; 63; 136. 4º Canadá: 35; 64; 53; 152. 5º Cuba: 33; 27; 38; 98. 6º Argentina: 32; 35; 34; 101. (www.uol.com.br. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Admita um novo critério para a classificação dos países no quadro de medalhas, em que a medalha de bronze vale 1 ponto, a de prata vale 2 pontos e a de ouro vale 3 pontos, ordenando-se os países pelo total de pontos obtidos com suas medalhas. Por esse novo critério, Argentina, Brasil, Cuba e EUA passam a totalizar 200, 326, 191 e 621 pontos, respectivamente. Calcule a pontuação do México e do Canadá pelo novo critério, e compare a classificação desses seis países no critério atual com o novo critério.' },
      { letter: 'b', prompt: 'Sabe-se que os jogos Pan-Americanos acontecem de quatro em quatro anos e que na edição do Rio de Janeiro, em 2007, o Brasil conquistou 157 medalhas. Considerando-se o total de medalhas conquistadas pelo Brasil nas últimas cinco edições desses jogos que aconteceram no século XXI, a mediana e a moda são, ambas, iguais a 141, e a média é igual a 146,6. Determine a sequência crescente do total de medalhas conquistadas pelo Brasil nessas cinco edições dos jogos e calcule o desvio padrão entre o maior (em Lima) e o menor (em Santo Domingo) número de medalhas conquistadas.' },
    ],
    modelAnswer: [
      'Item a: México: 37 × 3 + 36 × 2 + 63 = 246. Canadá: 35 × 3 + 64 × 2 + 53 = 286. Nova ordem: EUA (621), Brasil (326), Canadá (286), México (246), Argentina (200), Cuba (191). EUA e Brasil mantêm o 1º e o 2º lugares; Canadá e México trocam o 3º e o 4º; Argentina e Cuba trocam o 5º e o 6º.',
      'Item b: soma: 5 × 146,6 = 733. A moda e a mediana 141 indicam que esse valor aparece duas vezes: falta 733 – (171 + 157 + 141 + 141) = 123. Sequência: 123, 141, 141, 157, 171. Entre 171 e 123: média 147, desvios de 24 e –24, variância (24² + 24²)/2 = 576, desvio padrão 24.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2020_q17', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Curva a 1 m de um triângulo retângulo',
    prompt: 'Uma corda de 1 m de comprimento está conectada no ponto D de um triângulo retângulo ABC de ângulo reto no vértice A e medidas AB = 3 m e AC = 4 m. O ponto de conexão entre a corda e o triângulo pode deslizar livremente por todos os lados do triângulo. Durante o deslocamento do ponto D por todos os lados do triângulo, com o ponto E distando sempre 1 m do triângulo, E descreverá uma curva fechada, contida no plano do triângulo ABC, chamada de λ. Na figura, E está do lado de fora do triângulo.',
    figures: fig(17, 'Triângulo retângulo ABC com ângulo reto em A e uma corda presa no ponto D da hipotenusa, com a ponta E fora do triângulo'),
    subItems: [
      { letter: 'a', prompt: 'Faça um esboço do desenho de λ e calcule o comprimento dessa curva. Se responder por texto, descreva as partes da curva.' },
      { letter: 'b', prompt: 'Seja M o ponto mais distante do vértice B atingido pelo ponto E durante seu deslocamento e A′ a projeção ortogonal do ponto A sobre a hipotenusa do triângulo ABC. Calcule a distância entre os pontos M e A′.' },
    ],
    modelAnswer: [
      'Item a: BC = √(3² + 4²) = 5 m. λ tem três segmentos paralelos aos lados, por fora e a 1 m deles, com 3, 4 e 5 m, ligados por três arcos de raio 1 m com centros nos vértices. Os arcos somam uma volta completa (360º): 2π·1. Comprimento: 12 + 2π m ≈ 18,3 m.',
      'Item b: M fica no arco de centro C, no prolongamento de BC: BM = 5 + 1 = 6 m. No triângulo retângulo, AB² = BC·BA′: 9 = 5·BA′, e BA′ = 1,8 m. A′ e M estão na reta BC, do mesmo lado de B: distância = 6 – 1,8 = 4,2 m.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2020_q18', topicId: 'mat_geometria_espacial', subject: 'Matemática',
    topic: 'Bolas em caixas: equação do 2º grau e cubo inscrito na esfera',
    prompt: 'As figuras indicam, em vista superior, duas caixas reto-retangulares. A caixa 1 possui bolas verdes idênticas ao longo de toda a área da sua base, sem superposição e sem espaço entre elas. A caixa 2 possui bolas azuis idênticas ao longo de todo o seu contorno interno, sem superposição e sem espaço entre elas.',
    figures: fig(18, 'Vista superior da caixa 1, preenchida por linhas e colunas de bolas, e da caixa 2, de 3 m por 2 m, com bolas só no contorno'),
    subItems: [
      { letter: 'a', prompt: 'Admita que a caixa 1 tenha 1.591 bolas verdes, x colunas de bolas verdes e y linhas de bolas verdes. Sabendo que a diferença entre x e y, nessa ordem, é igual a 6, calcule x e y.' },
      { letter: 'b', prompt: 'Admita que a caixa 2 tenha 266 bolas azuis e que haja um cubo inscrito em uma dessas bolas. Calcule a medida da aresta desse cubo, sabendo que a base da caixa é um retângulo de 2 metros por 3 metros.' },
    ],
    modelAnswer: [
      'Item a: x·y = 1.591 e x = y + 6: y² + 6y – 1.591 = 0. Δ = 36 + 6.364 = 6.400: y = (–6 + 80)/2 = 37 e x = 43.',
      'Item b: seja d o diâmetro. Cabem 3/d bolas no comprimento e 2/d na largura; as 4 dos cantos seriam contadas duas vezes: 2(3/d + 2/d) – 4 = 266, logo 10/d = 270 e d = 1/27 m. A diagonal do cubo inscrito é o diâmetro: a√3 = 1/27, a = √3/81 m ≈ 2,1 cm.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2020_q19', topicId: 'mat_combinatoria', subject: 'Matemática',
    topic: 'Pinos e tomadas: probabilidade de encaixe',
    prompt: 'A figura indica seis tipos de tomadas e os pinos projetados para nelas se encaixarem (1-A, 2-B, 3-C, 4-D, 5-E e 6-F). Além dessa correspondência, sabe-se que: o pino A também se encaixa na tomada 2; o pino D também se encaixa nas tomadas 3 e 5; o pino E também se encaixa nas tomadas 3 e 4.',
    figures: fig(19, 'Seis tipos de tomadas, de 1 a 6, e seis tipos de pinos, de A a F'),
    subItems: [
      { letter: 'a', prompt: 'Sorteando-se aleatoriamente um tipo de pino e um tipo de tomada, qual é a probabilidade de que o encaixe entre eles possa ser feito?' },
      { letter: 'b', prompt: 'Sorteando-se aleatoriamente dois tipos de tomadas e dois tipos de pinos, qual é a probabilidade de que seja possível conectar um deles a uma tomada e o outro a outra?' },
    ],
    modelAnswer: [
      'Item a: são 6 × 6 = 36 pares. Encaixes: A em 1 e 2; B em 2; C em 3; D em 3, 4 e 5; E em 3, 4 e 5; F em 6: 2 + 1 + 1 + 3 + 3 + 1 = 11. P = 11/36.',
      'Item b: há C(6, 2) × C(6, 2) = 15 × 15 = 225 sorteios. Pares de tomadas que servem a cada par de pinos: AB 1; AC 2; AD 6; AE 6; AF 2; BC 1; BD 3; BE 3; BF 1; CD 2; CE 2; CF 1; DE 3; DF 3; EF 3. Total: 39. P = 39/225 = 13/75 ≈ 17%.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...base, id: 'disc_unifesp_2020_q20', topicId: 'mat_geometria_analitica', subject: 'Matemática',
    topic: 'Circunferência: ângulos e área de um pentágono',
    prompt: 'No plano cartesiano de eixos ortogonais foi desenhada uma circunferência λ, de centro A e equação geral x² + y² – 4x – 6y – 12 = 0. Os pontos B, C, D e E pertencem a λ, sendo BD um diâmetro de λ. Sabe-se ainda que a medida do ângulo CD̂B é de 30º e que CD e BE são segmentos paralelos. C e E ficam em lados opostos da reta BD.',
    figures: fig(20, 'Circunferência de centro A com diâmetro BD, pontos C e E, ângulo de 30º em D e o pentágono côncavo ACDEB em cinza'),
    subItems: [
      { letter: 'a', prompt: 'Determine as medidas dos ângulos CÂB, DB̂E e BÊD, indicadas na figura por α, β e ε.' },
      { letter: 'b', prompt: 'Calcule a área do pentágono côncavo ACDEB, destacado na figura em cinza.' },
    ],
    modelAnswer: [
      'Item a: α é ângulo central do arco BC, que o inscrito de 30º também enxerga: α = 60º. β e CD̂B são alternos internos, pois CD // BE: β = 30º. ε está inscrito em uma semicircunferência: ε = 90º.',
      'Item b: completando os quadrados: (x – 2)² + (y – 3)² = 25, raio 5. O pentágono é a união dos triângulos ACD e BDE. ACD: lados AC = AD = 5 e ângulo de 120º entre eles: 5 × 5 × sen 120º/2 = 25√3/4. BDE: retângulo em E, hipotenusa 10, catetos 5 e 5√3: 25√3/2. Área: 25√3/4 + 50√3/4 = 75√3/4 ≈ 32,5.',
    ],
    suggestedMinutes: 14,
  },
];

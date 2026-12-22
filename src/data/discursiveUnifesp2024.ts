// Unifesp 2024, 2º dia (UFSP2304): as 20 discursivas do caderno oficial, com
// respostas-modelo escritas e calculadas do zero. A questão 18 saiu sem a
// medida de um ângulo; o enunciado diz isso, e a resolução fica em função dele.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unifesp/2024/2dia/unifesp2024_2dia_prova.pdf';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unifesp-2024/q${String(n).padStart(2, '0')}.webp`), alt }];
const base = { board: 'Unifesp', year: 2024, sourceUrl: SRC } as const;

export const unifesp2024Discursive: DiscursiveQuestion[] = [
  {
    ...base, id: 'disc_unifesp_2024_q01', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Fluxo de energia: produtividade bruta e líquida',
    prompt: 'O esquema ilustra um modelo de fluxo de energia que ocorre em um ecossistema simplificado, em que os valores relativos estão na unidade kcal/m²/ano. PPB é a produtividade primária bruta, PPL é a produtividade primária líquida e PSL é a produtividade secundária líquida. No primeiro bloco, sem nome, entram 410.000 de luz absorvida; a PPB é 20.810 e a respiração libera 11.977 na forma de calor. Da PPL (valor não informado), 3.368 passam aos herbívoros e 5.465 aos decompositores. Seguem-se dois níveis de carnívoros. Todos os níveis perdem calor, que soma 410.000. (Sônia Lopes e Sergio Rosso. Conecte BIO, 2014. Adaptado.)',
    figures: fig(1, 'Esquema de fluxo de energia com fotossíntese, respiração, herbívoros, carnívoros, decompositores e calor total de 410.000 kcal/m²/ano'),
    subItems: [
      { letter: 'a', prompt: 'Qual é o nível trófico que não foi representado no primeiro “bloco” do esquema? O que ocorre com parte da energia calorífica ao se passar de um nível trófico para outro?' },
      { letter: 'b', prompt: 'De acordo com conhecimentos sobre fluxo energético, qual é o valor de PPL? Explique o que representa a PPL para os organismos que iniciam uma cadeia alimentar.' },
    ],
    modelAnswer: [
      'Item a: o dos produtores (1º nível trófico), organismos autótrofos. A cada nível, parte da energia do alimento é liberada como calor pela respiração celular, dissipa-se no ambiente e não volta a ser aproveitada pela cadeia: o fluxo de energia é unidirecional e decrescente.',
      'Item b: PPL = PPB – respiração = 20.810 – 11.977 = 8.833 kcal/m²/ano (confere com 3.368 + 5.465). Representa a energia que sobra aos produtores depois da própria respiração, armazenada como matéria orgânica (biomassa): é usada em crescimento e reprodução e fica disponível para herbívoros e decompositores.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2024_q02', topicId: 'bio_microbiologia', subject: 'Biologia',
    topic: 'Dengue e covid-19: vírus e transmissão por vetor',
    prompt: 'Enquanto as autoridades de saúde estavam focadas na nova covid-19, os EUA experimentavam a maior disseminação “na história” de outra doença: a dengue. Segundo um relatório da Organização Pan-Americana da Saúde (OPAS), em 2019, 3.139.335 casos da doença foram registrados, causando 1.538 mortes. (https://noticias.uol.com.br. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Qual é o grupo de micro-organismos de que faz parte o causador da covid-19 e da dengue? Por que esse grupo é considerado parasita intracelular obrigatório?' },
      { letter: 'b', prompt: 'Há algum tempo era impensada a propagação da dengue no hemisfério norte. Explique, do ponto de vista da transmissão, como pode ter ocorrido a propagação da dengue num país como os EUA.' },
    ],
    modelAnswer: [
      'Item a: vírus. São acelulares e não têm metabolismo próprio: só se reproduzem dentro de uma célula hospedeira, usando os ribossomos, as enzimas e a energia dela para copiar o material genético e fabricar suas proteínas.',
      'Item b: a dengue é transmitida pela picada da fêmea do mosquito Aedes aegypti (ou Aedes albopictus) infectada. A doença se propaga quando há o vetor e pessoas infectadas no mesmo lugar: o aumento da temperatura e a água parada nas cidades permitiram ao mosquito se instalar e se reproduzir em novas áreas; viajantes infectados levaram o vírus, os mosquitos locais o adquiriram ao picá-los e o passaram a outras pessoas.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2024_q03', topicId: 'bio_codigo_genetico_sintese', subject: 'Biologia',
    topic: 'Anemia falciforme: códon alterado e vantagem contra a malária',
    prompt: 'A hemoglobina é uma proteína composta por quatro cadeias de polipeptídeos, sendo cada uma delas formada por uma sequência de aminoácidos. Alterações nessa sequência podem provocar mudanças na forma e na função da hemoglobina. É o caso da doença anemia falciforme, cuja alteração de um aminoácido provoca uma deformidade nas hemácias devido à síntese de uma hemoglobina anormal. Regiões da África, com grande incidência de malária, apresentam alta frequência do alelo que determina a anemia falciforme. Trecho do polipeptídeo normal: Val – His – Leu – Thr – Pro – Glu – Glu – Lys. Trecho do polipeptídeo alterado: Val – His – Leu – Thr – Pro – Val – Glu – Lys.',
    figures: fig(3, 'Sequências de aminoácidos do polipeptídeo normal e do alterado, que diferem na sexta posição'),
    subItems: [
      { letter: 'a', prompt: 'O esquema ilustra a alteração específica no polipeptídeo, sendo possível deduzir as moléculas que são afetadas. Cite o número de códons alterados no RNA mensageiro. Justifique sua resposta.' },
      { letter: 'b', prompt: 'Explique, do ponto de vista evolutivo, a causa da alta frequência do alelo que determina a anemia falciforme nas regiões africanas com grande incidência de malária.' },
    ],
    modelAnswer: [
      'Item a: um códon. Cada códon do RNAm determina um aminoácido, e só o sexto aminoácido mudou (Glu por Val); os demais continuam iguais.',
      'Item b: seleção natural. As pessoas heterozigotas, com um alelo falciforme, são mais resistentes à malária, porque o plasmódio se desenvolve mal nas hemácias delas, e em geral não têm a forma grave da anemia. Onde há malária, elas sobrevivem e deixam mais descendentes que os homozigotos normais, e assim o alelo se mantém em alta frequência, mesmo sendo prejudicial em homozigose.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2024_q04', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Albinismo e polidactilia: gametas e heredograma',
    prompt: 'O albinismo é um caráter determinado por um alelo autossômico recessivo a e é caracterizado pela incapacidade de formar melanina na pele humana. A polidactilia é um caráter determinado por um alelo autossômico dominante D e é caracterizada pela formação de mais de cinco dedos nas mãos e/ou nos pés. Os pares de alelos relacionados a essas duas características estão localizados em cromossomos não homólogos. No heredograma, Giulia é não albina e com polidactilia; sua mãe é albina e sem polidactilia, e seu pai é não albino e com polidactilia. Heitor é não albino e sem polidactilia; seu pai é albino e sem polidactilia, e sua mãe é não albina e sem polidactilia.',
    figures: fig(4, 'Heredograma do casal Giulia e Heitor e de seus pais, com legenda de albinismo e polidactilia'),
    subItems: [
      { letter: 'a', prompt: 'De acordo com os dados, quantos tipos de gametas diferentes um indivíduo duplo-heterozigoto pode formar? Com qual lei de Mendel a atuação dos dois pares de alelos se relaciona?' },
      { letter: 'b', prompt: 'O heredograma ilustra a genealogia do casal Giulia e Heitor. Qual o genótipo completo de Giulia? Qual a probabilidade de o casal gerar uma menina não albina e sem polidactilia?' },
    ],
    modelAnswer: [
      'Item a: quatro tipos: AD, Ad, aD e ad. Relaciona-se com a 2ª lei de Mendel, da segregação independente, porque os pares de alelos estão em cromossomos não homólogos.',
      'Item b: Giulia é AaDd: tem A e D pelo fenótipo e recebeu a e d da mãe, aadd. Heitor é Aadd, pois recebeu a do pai albino. Menina = 1/2; não albina (Aa × Aa) = 3/4; sem polidactilia (Dd × dd) = 1/2. Probabilidade = 1/2 × 3/4 × 1/2 = 3/16.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2024_q05', topicId: 'bio_zoologia', subject: 'Biologia',
    topic: 'Guarás: funções das penas, fenótipo e ambiente',
    prompt: 'O vermelho escarlate que tinge o céu a cada voo chama atenção do observador mais desavisado. Com sua exuberante plumagem, os guarás (Eudocimus ruber) voltaram a Florianópolis. A revoada das aves não era vista havia mais de 200 anos, segundo pesquisadores da Universidade Federal de Santa Catarina. Entre os possíveis motivos da volta dos guarás está a recuperação de mangues na ilha, onde essas aves podem se alimentar. A coloração dos guarás vem do pigmento dos crustáceos (carotenoides) característicos dos ecossistemas como o manguezal, estuários e rios, dos quais se alimenta. (César Rosati. “Após 200 anos, guarás voltam a colorir céu de Florianópolis”. Folha de S. Paulo, 22.11.2019. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Além do voo, cite duas outras adaptações das penas para as aves.' },
      { letter: 'b', prompt: 'Suponha que um grupo de guarás deixe de se alimentar de crustáceos e passe a se alimentar de insetos sem carotenoides. Esse grupo terá alteração no fenótipo, no genótipo ou em ambos? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: duas entre: isolamento térmico, que ajuda a manter a temperatura do corpo (as aves são endotérmicas); impermeabilização, com a secreção da glândula uropigiana; camuflagem; atração de parceiros na reprodução.',
      'Item b: só no fenótipo. A cor resulta dos genes e do ambiente: sem os carotenoides da dieta, as penas novas nascem sem o vermelho intenso. A mudança de alimento não altera a sequência do DNA, então o genótipo continua o mesmo; se voltarem a comer crustáceos, a cor pode voltar.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2024_q06', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Tungstênio da scheelita: Nox e massa com rendimento',
    prompt: 'Considere o fluxograma do processo mais comum de obtenção do tungstênio a partir do mineral scheelita (CaWO₄). Etapa 1: CaWO₄ e HCl formam H₂WO₄ e CaCl₂. Etapa 2: H₂WO₄ forma H₂O e WO₃. Etapa 3: WO₃ e H₂ formam W e H₂O. (Metall, nº 57, dezembro de 2003.) Massas molares (g/mol): O = 16; Ca = 40; W = 184.',
    figures: fig(6, 'Fluxograma da obtenção de tungstênio em três etapas, da scheelita ao metal'),
    subItems: [
      { letter: 'a', prompt: 'Determine o número de oxidação do tungstênio no WO₃. Em qual etapa do processo de obtenção do tungstênio a partir da scheelita ocorre um processo de óxido-redução?' },
      { letter: 'b', prompt: 'Escreva a equação balanceada da reação que ocorre na etapa 1. Calcule a massa mínima de scheelita, em quilogramas, necessária para a obtenção de 69 kg de tungstênio metálico, considerando um rendimento de reação de 75%.' },
    ],
    modelAnswer: [
      'Item a: x + 3·(–2) = 0, logo o Nox do W é +6. A óxido-redução ocorre na etapa 3: o W passa de +6 a 0 (reduz) e o H de 0 a +1 (oxida). Nas etapas 1 e 2 nenhum Nox muda.',
      'Item b: CaWO₄ + 2 HCl → H₂WO₄ + CaCl₂. Cada mol de CaWO₄ (288 g) fornece 1 mol de W (184 g). Com rendimento total: 69 × 288/184 = 108 kg. Com 75%: 108/0,75 = 144 kg de scheelita.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2024_q07', topicId: 'qui_gases', subject: 'Química',
    topic: 'Carbonato de cálcio impuro: CO₂ coletado e pureza',
    prompt: 'Uma indústria farmacêutica recebeu um lote de carbonato de cálcio impuro utilizado como insumo na confecção de pasta de dente. Uma amostra de 0,25 g desse composto impuro foi colocada no fundo de um frasco, no qual foi adicionada solução de ácido clorídrico até que a amostra fosse totalmente consumida. A reação entre o ácido e a amostra produziu 48 mL de dióxido de carbono, coletado a 1,0 atm e 300 K em um tubo de ensaio. Equação da reação: CaCO₃(s) + 2 HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g). Massas molares (g/mol): C = 12; O = 16; Ca = 40.',
    figures: fig(7, 'Aparelhagem com funil de HCl sobre frasco com a amostra e tubo que coleta CO₂ sobre água'),
    subItems: [
      { letter: 'a', prompt: 'Qual o tipo de ligação química intermolecular existente na molécula de dióxido de carbono? Determine a geometria da molécula de dióxido de carbono.' },
      { letter: 'b', prompt: 'Considerando a constante universal dos gases ideais igual a 0,08 atm·L·mol⁻¹·K⁻¹, calcule a quantidade de matéria, em mol, de CaCO₃ na amostra inicial. Calcule a massa de impurezas presente na amostra inicial.' },
    ],
    modelAnswer: [
      'Item a: entre as moléculas de CO₂, que são apolares, atuam forças de dipolo instantâneo–dipolo induzido (forças de London). A geometria é linear.',
      'Item b: n(CO₂) = P·V/(R·T) = (1,0 × 0,048)/(0,08 × 300) = 2 × 10⁻³ mol. A proporção é 1:1, então havia 2 × 10⁻³ mol de CaCO₃. Massa: 2 × 10⁻³ × 100 = 0,20 g. Impurezas: 0,25 – 0,20 = 0,05 g.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2024_q08', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Benzoato de sódio: hidrólise, deslocamento e pH',
    prompt: 'O benzoato de sódio (C₆H₅COONa) é um sal orgânico largamente empregado como conservante na indústria alimentícia. Quando dissolvido em água destilada, o íon benzoato sofre hidrólise, produzindo o ácido benzoico: C₆H₅COO⁻(aq) + H₂O(l) ⇌ C₆H₅COOH(aq) + OH⁻(aq).',
    subItems: [
      { letter: 'a', prompt: 'Equacione a reação que representa a dissociação aquosa do benzoato de sódio. Explique o que ocorre com a concentração de ácido benzoico no equilíbrio quando se adicionam gotas de ácido clorídrico à solução aquosa de benzoato de sódio.' },
      { letter: 'b', prompt: 'Considerando a constante de hidrólise (Kh) do íon benzoato igual a 2,0 × 10⁻¹⁰ (a 25 ºC) e considerando o produto iônico da água (Kw) igual a 1,0 × 10⁻¹⁴ (a 25 ºC), calcule o pH de uma solução aquosa de benzoato de sódio de concentração 0,5 mol·L⁻¹, a 25 ºC.' },
    ],
    modelAnswer: [
      'Item a: C₆H₅COONa(s) → C₆H₅COO⁻(aq) + Na⁺(aq). A concentração de ácido benzoico aumenta: o H⁺ do HCl neutraliza o OH⁻ e, com menos OH⁻, o equilíbrio se desloca para a direita, formando mais ácido.',
      'Item b: seja x = [OH⁻] = [C₆H₅COOH]. Kh = x²/(0,5 – x) ≈ x²/0,5, porque x é muito pequeno. x² = 2,0 × 10⁻¹⁰ × 0,5 = 1,0 × 10⁻¹⁰, x = 1,0 × 10⁻⁵ mol/L. pOH = 5 e pH = 14 – 5 = 9.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2024_q09', topicId: 'qui_radioatividade', subject: 'Química',
    topic: 'Enxofre-35: partícula beta, isóbaros e atividade',
    prompt: 'O enxofre-35, radioisótopo com meia-vida de 87 dias, é utilizado em diversas áreas, com destaque para medicina nuclear, na terapia de tumores cartilaginosos malignos. A figura mostra o decaimento radioativo do enxofre-35 (³⁵S) a cloro-35 (³⁵Cl) com a emissão de certa partícula x. Números atômicos: S = 16; Cl = 17.',
    figures: fig(9, 'Esquema do decaimento do enxofre-35 a cloro-35 com emissão da partícula x'),
    subItems: [
      { letter: 'a', prompt: 'Dê o nome da partícula x emitida no decaimento representado na figura. Equacione a reação que representa o decaimento radioativo do enxofre-35.' },
      { letter: 'b', prompt: 'Qual o nome da semelhança existente entre os átomos do reagente e do produto da reação de decaimento? Determine a atividade inicial de uma amostra do radioisótopo enxofre-35 que apresentou atividade de 10 MBq após 348 dias de sua produção.' },
    ],
    modelAnswer: [
      'Item a: partícula beta (β⁻, um elétron). ³⁵₁₆S → ³⁵₁₇Cl + ⁰₋₁β.',
      'Item b: são isóbaros: têm o mesmo número de massa (35) e números atômicos diferentes. 348/87 = 4 meias-vidas, e a atividade caiu à metade 4 vezes: A₀ = 10 × 2⁴ = 160 MBq.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2024_q10', topicId: 'qui_organica_fundamentos', subject: 'Química',
    topic: 'Miconazol: função oxigenada, carbonos e quiralidade',
    prompt: 'O miconazol, cuja estrutura é mostrada na figura, é um fármaco de uso tópico amplamente utilizado na composição de pomadas para combater frieiras e micoses. A molécula tem dois anéis benzênicos, cada um com dois átomos de cloro, ligados por –CH₂–O–CH–, e um anel de cinco membros com dois nitrogênios preso por um –CH₂– ao carbono CH.',
    figures: fig(10, 'Fórmula estrutural do miconazol, com dois anéis diclorados, um oxigênio entre carbonos e um anel com dois nitrogênios'),
    subItems: [
      { letter: 'a', prompt: 'Dê o nome da função oxigenada presente na molécula de miconazol. Determine o número de carbonos terciários existentes em uma molécula de miconazol.' },
      { letter: 'b', prompt: 'Determine o número de pares de elétrons não compartilhados existentes em uma molécula de miconazol. Assinale, na estrutura, o carbono assimétrico existente na molécula de miconazol.' },
    ],
    modelAnswer: [
      'Item a: éter (C–O–C). Há 2 carbonos terciários (ligados a três outros carbonos): em cada anel benzênico, o carbono que prende a cadeia lateral. O CH ligado ao oxigênio se liga a só dois carbonos, e os carbonos com cloro também.',
      'Item b: 16 pares: 3 em cada um dos 4 Cl (12), 2 no O e 1 em cada um dos 2 N (2). O carbono assimétrico é o CH ligado a quatro grupos diferentes: H, O (do éter), o anel diclorado e o CH₂ que leva ao anel com nitrogênios.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2024_q11', topicId: 'fis_estatica', subject: 'Física',
    topic: 'Caixa sobre barra articulada: momento e equilíbrio',
    prompt: 'As figuras 1 e 2 mostram uma caixa de massa 4 kg apoiada, em repouso, sobre uma barra AB de massa desprezível ligada, pela articulação O, a uma torre vertical fixa. Na figura 1, a barra é mantida em repouso na horizontal por uma corrente de massa desprezível, presa em A, que forma 45º com a torre; A está a 0,4 m de O e a caixa, a 1,0 m de O, do outro lado. Quando a corrente é retirada, deixa-se a barra AB girar lentamente no sentido horário até ser novamente colocada em repouso, presa por uma trava (T), formando 30º com a torre (figura 2). Adotando g = 10 m/s² e desprezando o atrito na articulação O, calcule, em newtons:',
    figures: fig(11, 'Figura 1: barra horizontal com corrente a 45º e caixa a 1,0 m da articulação. Figura 2: barra inclinada a 30º da torre, com a caixa em repouso'),
    subItems: [
      { letter: 'a', prompt: 'a intensidade da força aplicada pela barra AB sobre a caixa e a intensidade da força de tração aplicada pela corrente sobre a barra AB, na situação da figura 1.' },
      { letter: 'b', prompt: 'a intensidade da força aplicada pela barra AB sobre a caixa, na situação da figura 2.' },
    ],
    modelAnswer: [
      'Item a: a caixa está em equilíbrio, então a força da barra equilibra o peso: 4 × 10 = 40 N. Momentos em relação a O: a componente da tração perpendicular à barra é T·sen 45º. T·sen 45º × 0,4 = 40 × 1,0, logo T = 100/sen 45º = 100√2 ≈ 141 N.',
      'Item b: 40 N. A caixa continua em repouso, e só a barra a toca: a força total da barra (resultante da normal com o atrito) precisa equilibrar o peso, vertical para cima. A normal sozinha é menor que 40 N, mas a pergunta é sobre a força aplicada pela barra, que inclui o atrito.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2024_q12', topicId: 'fis_calorimetria', subject: 'Física',
    topic: 'Água com cubos de gelo: vazão e equilíbrio térmico',
    prompt: 'Em um dia em que a temperatura ambiente estava elevada no litoral, uma pessoa retirou 3 litros de água a 40 ºC de um reservatório por meio de uma torneira com vazão constante de 4,5 L/min e, para resfriar essa água, acrescentou a ela vários cubos de gelo iguais, cada um com massa de 50 g e temperatura de –12 ºC, retirados de um freezer.',
    subItems: [
      { letter: 'a', prompt: 'Expresse a vazão da torneira em unidades do Sistema Internacional de Unidades (m³/s) e calcule o intervalo de tempo, em segundos, em que a pessoa retirou os 3 litros de água do reservatório, utilizando essa torneira.' },
      { letter: 'b', prompt: 'Sabe-se que o calor específico do gelo é 0,5 cal/(g·ºC), que o calor específico da água líquida é 1 cal/(g·ºC), que o calor latente de fusão do gelo é 80 cal/g, que a densidade da água é 1 g/cm³ = 10³ kg/m³, que a capacidade térmica do recipiente no qual a água foi colocada é desprezível e que não ocorreu perda de calor para o ambiente. Calcule quantos cubos de gelo foram acrescentados aos três litros de água para que, depois de atingido o equilíbrio térmico, a pessoa tivesse apenas água no estado líquido, a 22 ºC.' },
    ],
    modelAnswer: [
      'Item a: 4,5 L/min = 4,5 × 10⁻³ m³/60 s = 7,5 × 10⁻⁵ m³/s. Tempo: 3 × 10⁻³/(7,5 × 10⁻⁵) = 40 s.',
      'Item b: calor cedido pela água: 3.000 × 1 × (40 – 22) = 54.000 cal. Cada cubo recebe: aquecer o gelo, 50 × 0,5 × 12 = 300; fundir, 50 × 80 = 4.000; aquecer a água formada, 50 × 1 × 22 = 1.100; total 5.400 cal. Número de cubos: 54.000/5.400 = 10.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2024_q13', topicId: 'fis_optica_geometrica', subject: 'Física',
    topic: 'Aquário com glicerina: reflexão, ângulo limite e refração',
    prompt: 'Para demonstrar as leis da reflexão e da refração luminosa, foi montado um aquário de vidro transparente contendo glicerina até certa altura, com dois espelhos planos, E₁ e E₂, e uma fonte de laser. O espelho E₁ está apoiado, inclinado, na parede lateral esquerda e no fundo do aquário. O espelho E₂ está apoiado no fundo horizontal, com a face refletora voltada para cima. Um feixe de laser propagando-se pelo ar incide perpendicularmente na superfície da glicerina e, após a refração, sofre uma reflexão no espelho E₁, uma reflexão total na interface glicerina–ar (com ângulo de incidência de 60º), nova reflexão no espelho E₂ e refrata para o ar na face lateral direita, vertical. Adote 1,0 e 1,5 para os índices de refração absolutos do ar e da glicerina, respectivamente, e c = 3,0 × 10⁸ m/s.',
    figures: fig(13, 'Trajeto do laser no aquário com glicerina: entrada vertical, reflexão em E₁, reflexão total a 60º, reflexão em E₂ e saída pela lateral direita'),
    subItems: [
      { letter: 'a', prompt: 'Calcule, em m/s, a velocidade de propagação do laser na glicerina e, considerando as informações da figura, obtenha, em graus, o ângulo de incidência (i) desse feixe no espelho E₁.' },
      { letter: 'b', prompt: 'Obtenha o seno do ângulo limite para refração na interface glicerina–ar e o seno do ângulo de refração (r) quando o feixe de laser emerge para o ar, na face lateral direita do aquário.' },
    ],
    modelAnswer: [
      'Item a: v = c/n = 3,0 × 10⁸/1,5 = 2,0 × 10⁸ m/s. O raio chega a E₁ na vertical e sai fazendo 60º com a vertical (o mesmo ângulo que faz com a normal da superfície). O ângulo entre o raio incidente e o refletido é i + i = 60º, logo i = 30º.',
      'Item b: sen L = n(ar)/n(glicerina) = 1,0/1,5 = 2/3 ≈ 0,67. Depois de E₂, o raio continua a 60º com a vertical; a normal da face lateral é horizontal, então o ângulo de incidência nela é 30º. Snell: 1,5·sen 30º = 1,0·sen r, e sen r = 0,75.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2024_q14', topicId: 'fis_ondas_fundamentos', subject: 'Física',
    topic: 'Onda que passa de uma corda a outra',
    prompt: 'A figura mostra, fora de escala, duas cordas homogêneas, 1 e 2, de densidades lineares de massa µ₁ e µ₂ = 3µ₁, conectadas no ponto P. Observa-se uma onda propagando-se para a direita na corda 1, com velocidade v₁ e frequência f₁, antes de refratar para a corda 2, onde se propagará com velocidade e frequência v₂ e f₂, respectivamente. Sabe-se que, no mesmo intervalo de tempo Δt = 2 s em que essa onda percorrer o trecho de comprimento y, na corda 1, o ponto C, indicado na figura, realizará quatro oscilações completas na vertical. Sendo x a distância entre duas cristas consecutivas na corda 1 e sabendo que o sistema formado pelas duas cordas é submetido a uma força de tração de intensidade constante,',
    figures: fig(14, 'Onda na corda 1, com distância x entre cristas e trecho de comprimento y, ligada à corda 2 no ponto P'),
    subItems: [
      { letter: 'a', prompt: 'obtenha o valor de f₁, em Hz, e calcule o valor da razão y/x.' },
      { letter: 'b', prompt: 'obtenha o valor de f₂, em Hz, e calcule o valor da razão v₁/v₂.' },
    ],
    modelAnswer: [
      'Item a: f₁ = 4 oscilações/2 s = 2 Hz. A distância x é o comprimento de onda, e a onda avança um comprimento de onda por oscilação: em 4 oscilações, y = 4x. Logo y/x = 4.',
      'Item b: a frequência não muda na refração: f₂ = 2 Hz. Em uma corda, v = √(F/µ). Com a mesma tração F, v₁/v₂ = √(µ₂/µ₁) = √3 ≈ 1,7.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2024_q15', topicId: 'fis_circuitos', subject: 'Física',
    topic: 'Boneco de cilindros condutores: resistividade e associação',
    prompt: 'Em cursos relacionados à área da saúde, é comum a utilização de bonecos no estudo do comportamento eletrofisiológico do corpo humano. Considere que um desses bonecos seja feito de um material externo isolante e tenha, em seu interior, cinco cilindros constituídos de um mesmo material condutor representando os braços direito e esquerdo (BD e BE), o tórax (T) e as pernas direita e esquerda (PD e PE). Os cilindros são conectados entre si por fios de resistência desprezível e com o exterior por eletrodos. Área da base e comprimento: BD e BE, A e L; T, 9A e 1,5L; PD e PE, 4A e 2L. Admita que a resistência elétrica de cada braço seja R_B e que, em dois experimentos, seja estabelecida uma mesma diferença de potencial U entre os pontos A e B. Na figura 1, a corrente vai de uma mão à outra, pelos dois braços. Na figura 2, vai de uma mão aos dois pés, unidos no ponto B, passando por um braço, pelo tórax e pelas duas pernas. Responda em função apenas de R_B e de U:',
    figures: fig(15, 'Boneco com os cilindros dos braços, do tórax e das pernas, tabela de dimensões e caminhos da corrente nas figuras 1 e 2'),
    subItems: [
      { letter: 'a', prompt: 'Qual a resistência equivalente do boneco e a intensidade da corrente elétrica que o atravessa na montagem indicada na figura 1?' },
      { letter: 'b', prompt: 'Qual a resistência equivalente do boneco na montagem indicada na figura 2?' },
    ],
    modelAnswer: [
      'Item a: os dois braços estão em série: R_eq = R_B + R_B = 2R_B. Corrente: i = U/(2R_B).',
      'Item b: R = ρ·L/A, com R_B = ρ·L/A. Tórax: ρ·1,5L/(9A) = R_B/6. Cada perna: ρ·2L/(4A) = R_B/2; as duas em paralelo valem R_B/4. Em série com um braço e o tórax: R_eq = R_B + R_B/6 + R_B/4 = 17R_B/12.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2024_q16', topicId: 'mat_sequencias_matrizes', subject: 'Matemática',
    topic: 'Jardineiro e palmeiras: menor caminho e soma de PA',
    prompt: 'Em um parque, 31 palmeiras estão alinhadas de modo que a distância entre duas palmeiras consecutivas seja igual a 5 metros. Um jardineiro irá regar cada uma dessas palmeiras usando um balde, sendo que, com o balde cheio de água, é possível regar 1, 2 ou 3 palmeiras. Para encher o balde, o jardineiro só poderá usar a torneira localizada bem ao lado da primeira palmeira, e, toda vez que o jardineiro usa essa torneira, ele enche o balde.',
    subItems: [
      { letter: 'a', prompt: 'Quantos metros, no mínimo, esse jardineiro deve caminhar para regar as 4 primeiras palmeiras? Quantos metros, no mínimo, esse jardineiro deve caminhar para regar as 5 primeiras palmeiras?' },
      { letter: 'b', prompt: 'Suponha desprezível o tempo para regar cada palmeira e que, se o balde estiver vazio ou parcialmente cheio, a torneira sempre leve 1 minuto para enchê-lo. Estando o balde inicialmente vazio e sabendo que o jardineiro leva 6 segundos para caminhar entre duas palmeiras consecutivas, determine o tempo mínimo, em minutos, para o jardineiro regar todas as 31 palmeiras.' },
    ],
    modelAnswer: [
      'Item a: 4 palmeiras: ele rega a 1ª, ao lado da torneira, enche o balde de novo e rega a 2ª, a 3ª e a 4ª, sem precisar voltar: 3 × 5 = 15 m. 5 palmeiras: um balde rega só até a 2ª (ida e volta, 2 × 5 = 10 m) e o seguinte rega a 3ª, a 4ª e a 5ª (ida, 4 × 5 = 20 m): 30 m.',
      'Item b: rega a 1ª sozinha, sem andar; as outras 30 em 10 grupos de 3, terminando nas palmeiras 4, 7, …, 31, a 3, 6, …, 30 intervalos da torneira. Só no último grupo ele não volta: 2 × (3 + 6 + … + 27) + 30 = 2 × 135 + 30 = 300 intervalos. Tempo andando: 300 × 6 s = 1.800 s = 30 min. O balde é enchido 11 vezes (1 + 10): 11 min. Total mínimo: 41 min.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...base, id: 'disc_unifesp_2024_q17', topicId: 'mat_geometria_analitica', subject: 'Matemática',
    topic: 'Parábola por foco e diretriz',
    prompt: 'Uma parábola é uma curva formada por todos os pontos P(x, y) do plano que estão igualmente distantes de um ponto fixo F (chamado foco) e de uma reta fixa d (chamada diretriz). A parábola do gráfico tem por vértice o ponto V, o foco F = (4, –4), e diretriz d: y = x.',
    figures: fig(17, 'Parábola com foco no quarto quadrante e diretriz y = x, com um ponto P equidistante do foco e da reta'),
    subItems: [
      { letter: 'a', prompt: 'Sabendo que nessa parábola o vértice V é ponto médio entre o foco F e a origem (0, 0), determine as coordenadas do vértice V da parábola.' },
      { letter: 'b', prompt: 'O módulo da expressão algébrica x – y é denotado por |x – y|, e sabe-se que |x – y|² = (x – y)². A distância d(P,d) entre um ponto P(x, y) do plano e a reta d: y = x é dada por d(P,d) = |x – y|/√2. Para determinar a equação de uma parábola, desenvolve-se a equação d(P,F) = d(P,d), em que d(P,F) é a distância entre o ponto P(x, y) e o foco F da parábola. Com base nessas informações, determine e desenvolva a equação da parábola representada no gráfico.' },
    ],
    modelAnswer: [
      'Item a: V = ((4 + 0)/2, (–4 + 0)/2) = (2, –2).',
      'Item b: √[(x – 4)² + (y + 4)²] = |x – y|/√2. Elevando ao quadrado e multiplicando por 2: 2(x² – 8x + 16 + y² + 8y + 16) = x² – 2xy + y². Logo x² + 2xy + y² – 16x + 16y + 64 = 0. Conferência com V: 4 – 8 + 4 – 32 – 32 + 64 = 0.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2024_q18', topicId: 'mat_geometria_espacial', subject: 'Matemática',
    topic: 'Pirâmide oblíqua: volume e planificação',
    prompt: 'Em uma pirâmide oblíqua de vértice V e base quadrada ABCD de lado 4 cm, o ponto M é médio da aresta AB, o ponto H é o pé da perpendicular da altura da pirâmide que passa por V, o segmento MH é perpendicular à aresta AB, e a distância entre os pontos M e H é 3 cm, conforme mostra a figura. Aviso do CRIVO: a figura do caderno marca o ângulo VM̂H, mas não traz a medida, e sem ela (ou sem a altura) não há resposta numérica. Chame esse ângulo de θ e responda em função dele.',
    figures: fig(18, 'Pirâmide oblíqua de base ABCD com altura VH, ponto médio M de AB e o ângulo VMH marcado sem medida'),
    subItems: [
      { letter: 'a', prompt: 'Calcule o volume da pirâmide.' },
      { letter: 'b', prompt: 'Esboce uma planificação dessa pirâmide e calcule a área dessa planificação.' },
    ],
    modelAnswer: [
      'Item a: no triângulo VMH, retângulo em H, VH = 3·tg θ. Volume = (1/3) × 4² × 3·tg θ = 16·tg θ cm³.',
      'Item b: a planificação é o quadrado de lado 4 com um triângulo em cada lado; os das faces VAD e VBC são iguais entre si. H está a 3 cm de AB, a 1 cm de CD e a 2 cm de AD e de BC. As alturas das faces, por Pitágoras com VH, são: VAB, √(9 + 9tg²θ) = 3/cos θ; VCD, √(1 + 9tg²θ); VAD e VBC, √(4 + 9tg²θ). Área = 16 + 6/cos θ + 2√(1 + 9tg²θ) + 4√(4 + 9tg²θ) cm².',
    ],
    suggestedMinutes: 18,
    note: 'O caderno oficial não informa a medida do ângulo marcado na figura. O dado que falta não foi inventado: a resolução fica em função dele.',
  },
  {
    ...base, id: 'disc_unifesp_2024_q19', topicId: 'mat_teoria_numeros', subject: 'Matemática',
    topic: 'Função em código: leitura de algarismos',
    prompt: 'Na linguagem de programação Julia, considere que a função Leia(t) recebe uma variável numérica t e retorna um número que representa a leitura das quantidades de algarismos iguais e em sequência de t. Por exemplo, Leia(511155) retorna 153125, pois 511155 inicia com uma sequência de 1 único algarismo 5, depois tem 3 algarismos 1 em sequência e, depois, tem 2 algarismos 5 em sequência. Os retornos de Leia(1) e Leia(112) são, respectivamente, 11 e 2112. Nessa linguagem, o comando respx = "$respx$c" concatena o valor da variável c à direita da variável respx. Por exemplo, se a variável respx tiver valor "" (ou seja, sem valor) e a variável c tiver valor 567, o comando mudará o valor de respx para "567", e se respx tiver valor "567" e c tiver valor 8, o comando mudará o valor de respx para "5678".',
    subItems: [
      { letter: 'a', prompt: 'Uma função pode receber como argumento o retorno de outra chamada da mesma função. Por exemplo, Leia(Leia(12)) inicia determinando Leia(12) e, depois, passa o resultado para uma nova chamada da função Leia. Determine o retorno de Leia(Leia(12233)).' },
      { letter: 'b', prompt: 'Considere o seguinte código em Julia. Linha 1: resp = string(Leia(11122)), que atribui a resp o valor de Leia(11122). Linha 2: n = length(resp), o número de algarismos de resp. Linha 3: respx = "", sem valor. Linha 4: for i = 1:n, início de um loop repetido n vezes, com i de 1 até n. Dentro do loop: c = parse(Int64, resp[i]), que atribui a c o algarismo de resp na posição i, contada da esquerda para a direita; em seguida, só se c for diferente de 1 (if c != 1), executam-se c += 1, que aumenta c em 1 unidade, e respx = "$respx$c". Fim do loop. Última linha: resultado = Leia(respx). Determine o valor da variável resultado após a execução desse código.' },
    ],
    modelAnswer: [
      'Item a: em 12233 há um 1, dois 2 e dois 3: Leia(12233) = 112223. Nesse número há dois 1, três 2 e um 3: Leia(112223) = 213213.',
      'Item b: em 11122 há três 1 e dois 2: resp = "3122", n = 4. No loop: 3 vira 4, respx = "4"; 1 é ignorado; 2 vira 3, respx = "43"; 2 vira 3, respx = "433". Leia(433): um 4 e dois 3. resultado = 1423.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2024_q20', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Turistas por nacionalidade: probabilidade condicional',
    prompt: 'Considere a seguinte distribuição de turistas, de diferentes nacionalidades, em um cruzeiro. Homens: 140 italianos, 280 chineses e 90 sul-africanos. Mulheres: 210 italianas, 190 chinesas e 90 sul-africanas.',
    subItems: [
      { letter: 'a', prompt: 'Escolhendo-se aleatoriamente um dos turistas desse cruzeiro, determine a probabilidade de esse turista ter nacionalidade sul-africana.' },
      { letter: 'b', prompt: 'Um dos turistas desse cruzeiro foi escolhido aleatoriamente. Sabendo que o turista escolhido não tem nacionalidade italiana, determine a probabilidade de que ele seja uma mulher.' },
    ],
    modelAnswer: [
      'Item a: total: 350 italianos + 470 chineses + 180 sul-africanos = 1.000. P = 180/1.000 = 18%.',
      'Item b: a condição reduz o espaço aos não italianos: 470 + 180 = 650. Mulheres entre eles: 190 + 90 = 280. P = 280/650 = 28/65 ≈ 43%.',
    ],
    suggestedMinutes: 8,
  },
];

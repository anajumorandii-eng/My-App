// Fuvest 2024, 2ª fase, 2º dia: as 18 questões de Biologia, Física e Química.
// F01, Q06 e B03 já existiam em versão resumida ou incompleta (Q06 sem a
// tabela, B03 sem os resultados e sem o item c). Aqui estão com o texto
// oficial e os ids antigos, que os Resumos citam e que guardam o progresso.
//
// Enunciado transcrito do caderno oficial; resposta-modelo escrita e calculada
// aqui, e comparada com o caderno de respostas esperadas da banca.
import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.fuvest.br/wp-content/uploads/fuvest2024_segunda_fase_prova_2dia.pdf';
const fig = (nome: string, alt: string) => ({ url: mediaUrl(`/question-media/discursivas/fuvest-2024/${nome}.webp`), alt });
const base = { board: 'Fuvest', year: 2024, sourceUrl: SRC } as const;

const nota = (codigo: string, extra = '') =>
  `Questão ${codigo}. Transcrita do caderno oficial da Fuvest (2ª fase, 2º dia).${extra ? ` ${extra}` : ''} A resposta-modelo é do CRIVO, conferida com as respostas esperadas publicadas pela banca.`;

export const fuvestCiencias2024Discursive: DiscursiveQuestion[] = [
  {
    ...base,
    id: 'disc_fuvest_2024_b01',
    topicId: 'bio_ecologia',
    subject: 'Biologia',
    topic: 'Teia alimentar: pardais, gafanhotos e a fome na China',
    prompt: 'Na China, até 1958, grandes populações de pardais se alimentavam de grãos, em especial arroz e trigo. Naquele ano, o governo chinês instituiu uma lei estimulando cidadãos a dizimar as populações dessas aves, objetivando controlar o que era chamado de "peste" dos pardais. Estima-se que quase 2 bilhões de pardais foram mortos nesse período. A consequência do desaparecimento dos pardais, ainda em 1958, foi uma explosão populacional de gafanhotos, que infestaram as mesmas plantações e alteraram os níveis de produção de grãos. Essa alteração da produção afetou a população humana da China. Em 1960, o governo chinês reverteu a lei para evitar mais mortes de pardais, e o país chegou a importar 250 mil pardais da União Soviética para recolonizar seus campos. A partir de então, as populações de gafanhotos declinaram, impactando novamente os sistemas produtivos, o que, por sua vez, afetou também a população humana chinesa.\n\nO gráfico complementa os dados do texto para o período de 1955 a 1964. A linha pontilhada representa uma estimativa da produção de grãos (em milhões de toneladas), e a linha contínua representa a taxa de mortalidade da população humana (em óbitos por mil habitantes).',
    figures: [fig('b01', 'Gráfico de 1955 a 1964. Produção de grãos, em milhões de toneladas: 191, 194, 195, 169, 143, 133, 154, 164, 180 e 185. Taxa de mortalidade, em óbitos por mil habitantes: 12,3; 11,4; 10,8; 12,0; 14,6; 25,4; 14,2; 10,0; 10,0 e 11,5. O mínimo de grãos e o máximo de mortalidade ocorrem em 1960.')],
    subItems: [
      { letter: 'a', prompt: 'Explique a relação entre a taxa de mortalidade da população humana chinesa e a produção de grãos mostrada no gráfico.' },
      { letter: 'b', prompt: 'Num gráfico de tamanho da população por ano, de 1955 a 1964, represente as curvas que refletem os dados descritos para o tamanho das populações de pardais e de gafanhotos.' },
      { letter: 'c', prompt: 'Represente graficamente a teia trófica com os organismos envolvidos no processo descrito.' },
    ],
    modelAnswer: [
      'Item a: a relação é inversa. Quando a produção de grãos cai, de 195 para 133 milhões de toneladas entre 1957 e 1960, a mortalidade sobe, de 10,8 para 25,4 óbitos por mil, porque falta alimento. Quando a produção se recupera, depois de 1960, a mortalidade volta a cair.',
      'Item b: a curva dos pardais é alta até 1958, despenca com a matança e volta a crescer a partir de 1960. A dos gafanhotos faz o contrário: é baixa até 1958, dispara sem o predador e cai a partir de 1960. As curvas ficam espelhadas; a altura de uma em relação à outra não importa.',
      'Item c: as setas vão do alimento para quem o come. Grãos (arroz e trigo) → gafanhotos; grãos → pardais; grãos → seres humanos; gafanhotos → pardais. Os grãos são os produtores; o pardal é consumidor primário (come grãos) e secundário (come gafanhotos).',
    ],
    suggestedMinutes: 15,
    note: nota('B01', 'A grade em branco da folha de respostas foi descrita no item b.'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_b02',
    topicId: 'bio_evolucao',
    subject: 'Biologia',
    topic: 'Seleção natural direcional na mariposa Biston betularia',
    prompt: 'Os indivíduos da mariposa Biston betularia apresentam variação de coloração que vai desde tons mais claros até mais escuros. Populações dessa mariposa na Grã-Bretanha apresentavam uma maior frequência de fenótipos mais claros antes da Revolução Industrial (RI). Com o avanço da RI, a liberação maciça de fuligem pelas máquinas tornou mais escuras as superfícies onde as mariposas pousavam, como as árvores e estruturas urbanas. Com isso, o número de indivíduos de fenótipos mais claros diminuiu. O esquema sintetiza esse fenômeno.\n\nCom base no texto e no esquema, e considerando que o tamanho da população de mariposas permaneceu inalterado depois da RI, responda.',
    figures: [
      fig('b02', 'Esquema: antes da Revolução Industrial, doze mariposas, dez claras e duas escuras. Depois, doze mariposas, a grande maioria escura e só duas mais claras.'),
      fig('b02c', 'Gráfico do item c: frequência de indivíduos em função do fenótipo, do mais claro, à esquerda, ao mais escuro, à direita. A linha tracejada, que representa a população antes da Revolução Industrial, é uma curva em forma de sino.'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Qual é o processo evolutivo envolvido nas mudanças da frequência dos fenótipos ao longo do tempo, passando de uma predominância dos mais claros (antes da RI) para uma predominância dos mais escuros (depois da RI)?' },
      { letter: 'b', prompt: 'Cite o fator biótico que explica a diminuição de fenótipos mais claros. Justifique a sua resposta.' },
      { letter: 'c', prompt: 'No gráfico, a abcissa indica o fenótipo (de mais claro a mais escuro), e a ordenada indica a frequência de indivíduos. A linha tracejada é a síntese do padrão de distribuição dos fenótipos pré-RI. No mesmo gráfico, represente a curva de distribuição dos fenótipos pós-RI.' },
    ],
    modelAnswer: [
      'Item a: seleção natural (do tipo direcional).',
      'Item b: a predação, principalmente por aves. Com a fuligem escurecendo troncos e paredes, as mariposas claras perderam a camuflagem, ficaram mais visíveis e foram mais comidas. As escuras se confundiam com o fundo, sobreviviam mais e deixavam mais descendentes.',
      'Item c: outra curva em sino, com o pico deslocado para a direita, na direção dos fenótipos mais escuros. Como o tamanho da população não mudou, a área sob a curva deve ficar parecida com a da tracejada.',
    ],
    suggestedMinutes: 12,
    note: nota('B02'),
  },
  {
    ...base,
    id: 'disc_fuvest_bio_2024',
    topicId: 'bio_fisio_animal',
    subject: 'Biologia',
    topic: 'Hematologia e imunologia — interpretação de exame de sangue',
    prompt: 'A tabela a seguir mostra o resultado de algumas variáveis de um exame de sangue realizado por uma pessoa adulta. Os dados dos exames são relacionados à série vermelha, à série branca e a alguns patógenos.\n\nSérie vermelha (resultado; intervalo de referência para o estado "normal"):\n• Eritrócitos: 4,58 × 10⁶/μL; 4,50 a 5,50 × 10⁶/μL\n• Hemoglobina: 15,3 g/dL; 13,0 a 17,0 g/dL\n• Hematócrito: 46,5%; 40,0 a 50,0%\n\nSérie branca:\n• Leucócitos: 14.180/μL; 4.000 a 10.000/μL\n• Neutrófilos: 13.457/μL; 1.800 a 7.800/μL\n• Eosinófilos: 0/μL; 20 a 500/μL\n• Basófilos: 0/μL; 20 a 100/μL\n• Linfócitos: 553/μL; 1.000 a 3.000/μL\n• Monócitos: 170/μL; 200 a 1.000/μL\n\nPatógeno (todos para anticorpos IgM):\n• Citomegalovírus: 0,2; não reagente < 0,7; reagente ≥ 1,0\n• Vírus da COVID-19: 0,4 UA/mL; não reagente < 0,9; reagente ≥ 1,1\n• Vírus da dengue: < 0,1; não reagente < 0,8; reagente ≥ 1,1\n• Toxoplasma: 35,7; não reagente < 0,5; reagente ≥ 0,6\n• Herpes simplex 1/2: 0,4; não reagente < 0,9; reagente ≥ 1,1',
    subItems: [
      { letter: 'a', prompt: 'Que evidências permitem dizer que essa pessoa não tem um quadro de anemia?' },
      { letter: 'b', prompt: 'Cite todos os elementos que permitem afirmar que essa pessoa tem um quadro infeccioso e inflamatório.' },
      { letter: 'c', prompt: 'Qual patógeno gerou esse quadro infeccioso? Cite um sintoma relacionado a essa doença.' },
    ],
    modelAnswer: [
      'Item a: toda a série vermelha está dentro do intervalo de referência: eritrócitos (4,58 × 10⁶/μL), hemoglobina (15,3 g/dL) e hematócrito (46,5%). Na anemia, esses valores estariam abaixo do normal.',
      'Item b: os seis elementos da série branca estão alterados: leucócitos e neutrófilos acima do normal; eosinófilos, basófilos, linfócitos e monócitos abaixo.',
      'Item c: o Toxoplasma (T. gondii), causador da toxoplasmose. É o único com IgM reagente (35,7, com limite de 0,6), e o IgM indica infecção recente. Um sintoma entre: febre, dores no corpo, cansaço, gânglios linfáticos inchados, dor de cabeça, alterações na visão ou convulsões.',
    ],
    suggestedMinutes: 14,
    note: nota('B03', 'A tabela foi passada para o texto. O exame é o de um caso criado pela prova; não use para interpretar exame real.'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_b04',
    topicId: 'bio_codigo_genetico_sintese',
    subject: 'Biologia',
    topic: 'Barata tem cheiro? Insetos, herança e mutação',
    prompt: 'Barata tem cheiro?\n\nEsses insetos são controversos até quanto ao odor que liberam. Há pessoas que garantem sentir cheiro de barata. Essa habilidade é conferida pela presença de uma proteína codificada pelo gene TAAR5, que se expressa no epitélio olfativo, e que é ativada pela trimetilamina, uma substância que é liberada por baratas para comunicação entre indivíduos.\n\nO gene TAAR5 localiza-se no cromossomo 6 humano. Uma mutação que leva à substituição de um aminoácido serina por uma prolina reduz a capacidade do ser humano de detectar a trimetilamina. Somente pessoas que possuem a mutação em homozigose não sentem cheiro de barata.\n\nModificado de www.uol.com.br/vivabem, 03/08/2023.\n\nNote e adote: códons do RNAm que codificam a serina: UCU/UCC/UCA/UCG. Códons do RNAm que codificam a prolina: CCU/CCC/CCA/CCG.',
    subItems: [
      { letter: 'a', prompt: 'Cite uma característica morfológica exclusiva e comum a todos os animais da mesma classe das baratas.' },
      { letter: 'b', prompt: 'Qual é o padrão de herança da habilidade de sentir o cheiro de barata? Justifique a sua resposta.' },
      { letter: 'c', prompt: 'Em que molécula ocorrem as mutações que repercutem em alteração na estrutura de proteínas? Qual foi o nucleotídeo substituído que gerou a mutação?' },
    ],
    modelAnswer: [
      'Item a: três pares de pernas (seis patas). Também valem o corpo dividido em cabeça, tórax e abdômen e a presença de asas. Prefira essas: a banca aceitou também "um par de antenas", mas centopeias e piolhos-de-cobra têm um par, então não é exclusivo dos insetos.',
      'Item b: autossômico dominante. O gene fica no cromossomo 6, que é um autossomo, e só perde a habilidade quem tem a mutação nos dois alelos. Basta um alelo normal para sentir o cheiro.',
      'Item c: no DNA. Comparando os códons, muda só a primeira base do RNAm: UC_ (serina) vira CC_ (prolina), isto é, U por C. Na fita molde do DNA, a adenina (A) que correspondia ao U foi substituída por guanina (G).',
    ],
    suggestedMinutes: 12,
    note: nota('B04'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_b05',
    topicId: 'bio_fisio_vegetal',
    subject: 'Biologia',
    topic: 'Fenologia foliar, clima e balanço de carbono',
    prompt: 'O ciclo de produção e queda de folhas das plantas ao longo do ano, denominado fenologia foliar, é regulado por hormônios, cuja produção é influenciada principalmente pela temperatura e quantidade de horas de luz durante o dia (= fotoperíodo). Numa floresta cujas condições ambientais estão representadas nas figuras I e II, para o ano de 1980, notou-se que, ao longo das últimas quatro décadas, houve alterações na fenologia foliar das árvores, representada na figura III. Os pesquisadores acreditam que essas alterações fenológicas são devidas às mudanças climáticas globais.\n\nCom base nos três gráficos apresentados, responda.',
    figures: [
      fig('b05i', 'Figura I, climograma: a chuva fica entre cerca de 85 e 145 mm em todos os meses. A temperatura é de cerca de 25 °C em janeiro e fevereiro, cai a cerca de 14 °C em junho e julho e volta a subir até dezembro.'),
      fig('b05ii', 'Figura II, fotoperíodo em horas de luz por dia: cerca de 15,7 em janeiro, mínimo de cerca de 10,2 no meio do ano e volta a cerca de 15,7 em dezembro.'),
      fig('b05iii', 'Figura III, quantidade de folhas ao longo das estações. Em 1980, as folhas verdes surgem aos poucos na primavera, chegam ao máximo no fim do verão e caem num período curto, no começo do inverno. Em 2020, surgem no começo da primavera e chegam ao máximo no começo do verão; a queda começa mais cedo, no outono, e dura mais, até o inverno.'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Qual é a zona climática em que ocorre essa floresta?' },
      { letter: 'b', prompt: 'Cite duas alterações no padrão fenológico foliar que ocorreram entre 1980 e 2020.' },
      { letter: 'c', prompt: 'Como essas alterações fenológicas poderiam afetar o balanço de carbono na atmosfera? Justifique a sua resposta.' },
    ],
    modelAnswer: [
      'Item a: zona temperada (também se aceita subtropical), no hemisfério sul. O fotoperíodo varia muito no ano, de cerca de 10 a quase 16 horas, e as estações são bem marcadas, com o frio e os dias curtos em junho e julho.',
      'Item b: duas entre: a produção de folhas ficou mais precoce; o período com folhas verdes ficou mais longo; a queda das folhas começou mais cedo; a queda passou a durar mais tempo.',
      'Item c: podem reduzir o carbono da atmosfera. Com folhas verdes por mais tempo no ano, a floresta faz mais fotossíntese no total e retira mais CO₂ do ar, que fica armazenado como matéria orgânica.',
    ],
    suggestedMinutes: 14,
    note: nota('B05'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_b06',
    topicId: 'bio_botanica',
    subject: 'Biologia',
    topic: 'Restinga: zonação, salinidade e biomassa',
    prompt: 'Ambientes de restinga apresentam diversas zonas de vegetação no trecho entre a linha da maré mais alta e o interior do continente, criando uma zonação, como esquematizado no perfil de vegetação da figura. As plantas dessas zonas (A, B, C, D, E) apresentam adaptações ao gradiente de condições ambientais em que se encontram.\n\nOs gráficos mostram o aumento de biomassa durante um experimento realizado com duas espécies de plantas: o feijão-da-praia, que se encontra na zona A, e o maracujá-da-praia, que ocorre na zona C. Indivíduos dessas duas plantas foram regados com água destilada (H₂O) e solução salina nas concentrações de 3% e 10%.',
    figures: [
      fig('b06a', 'Perfil da restinga, do mar (0 m) ao interior (200 m). A vegetação aumenta de porte com a distância: zona A, rasteira e esparsa; B, arbustos baixos; C, arbustos maiores; D, árvores; E, árvores altas, na mata fechada.'),
      fig('b06b', 'Dois gráficos de aumento de biomassa, em gramas, em 56 dias. Feijão-da-praia: cerca de 36 g com água destilada, 32 g com solução a 3% e quase zero a 10%. Maracujá-da-praia: cerca de 36 g com água destilada, cerca de 6 g a 3% e zero a 10%.'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Cite uma possível adaptação de uma planta da zona A para sobreviver no solo móvel da duna.' },
      { letter: 'b', prompt: 'Compare a tolerância de cada uma das plantas à salinidade. Justifique a sua resposta com base nos gráficos.' },
      { letter: 'c', prompt: 'Num gráfico de biomassa por distância, de 0 a 200 metros, demonstre o padrão da curva de biomassa vegetal total ao longo da zonação representada no perfil de vegetação.' },
    ],
    modelAnswer: [
      'Item a: caule rastejante (estolonífero), que se espalha sobre a areia, ou raízes adventícias, que saem dos nós do caule e fixam a planta em vários pontos.',
      'Item b: o feijão-da-praia tolera mais o sal. Regado com solução a 3%, cresce quase como com água destilada (cerca de 32 g contra 36 g). O maracujá-da-praia, a 3%, cresce muito pouco (cerca de 6 g). A 10%, nenhuma das duas se desenvolve. Isso combina com a zona A, mais perto do mar e mais salina.',
      'Item c: uma curva crescente. A biomassa é quase zero junto ao mar, sobe devagar nas zonas A e B e aumenta bastante em C, D e E, onde estão as árvores, com o maior valor perto dos 200 m.',
    ],
    suggestedMinutes: 14,
    note: nota('B06', 'Os eixos em branco da folha de respostas foram descritos no item c.'),
  },
  {
    ...base,
    id: 'disc_fuvest_fis_2024',
    topicId: 'fis_calorimetria',
    subject: 'Física',
    topic: 'Termologia e densidade — degelo do Ártico',
    prompt: 'Um estudo recente feito por pesquisadores do Caltech mostrou que, desde o início do século XXI, o volume de gelo acumulado no oceano Ártico durante o inverno diminuiu em cerca de 6000 km³, redução em grande parte impulsionada pela mudança na espessura do gelo, passando de um padrão denominado "plurianual" para outro padrão conhecido como "gelo marinho sazonal".\n\nSegundo os autores do estudo, o gelo mais antigo e plurianual tende a ser mais espesso e, portanto, seu derretimento é mais demorado. À medida que esse "reservatório" de gelo "antigo" marinho do Ártico se esgota e o gelo sazonal passa a predominar, espera-se que a espessura e o volume globais do gelo marinho do Ártico diminuam.\n\nSahra Kacimi et al., Geophysical Research Letters (2022).\n\nNote e adote, propriedades do gelo (plurianual ou sazonal): densidade = 0,92 g/cm³; calor específico = 2 × 10³ J/(kg·°C); calor latente de fusão = 3 × 10⁵ J/kg.',
    subItems: [
      { letter: 'a', prompt: 'Estime, em kg, o acréscimo na massa de água no oceano devido ao degelo no Ártico desde o início do século XXI.' },
      { letter: 'b', prompt: 'Sabendo que a área do oceano Ártico é de aproximadamente 1,5 × 10⁷ km², se todo esse gelo perdido formasse uma camada sobre a superfície desse oceano, qual seria a espessura dessa camada?' },
      { letter: 'c', prompt: 'Estime a mínima quantidade de energia (em joules) para derreter completamente uma tonelada de gelo inicialmente a uma temperatura de −20 °C.' },
    ],
    modelAnswer: [
      'Item a: V = 6000 km³ = 6 × 10¹² m³ e d = 0,92 g/cm³ = 920 kg/m³. m = d·V = 920 · 6 × 10¹² ≈ 5,5 × 10¹⁵ kg.',
      'Item b: A = 1,5 × 10⁷ km² = 1,5 × 10¹³ m². Espessura = V/A = 6 × 10¹² ÷ (1,5 × 10¹³) = 0,4 m, ou 40 cm.',
      'Item c: primeiro o gelo aquece até 0 °C, depois derrete. Q = m·c·ΔT + m·L = 1000 · 2 × 10³ · 20 + 1000 · 3 × 10⁵ = 4 × 10⁷ + 3 × 10⁸ = 3,4 × 10⁸ J.',
    ],
    suggestedMinutes: 12,
    note: nota('F01'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_f02',
    topicId: 'fis_estatica',
    subject: 'Física',
    topic: 'Filtro de torneira: pressão, coluna de água e vazão',
    prompt: 'No manual de instalação de um filtro de torneira, consta a seguinte mensagem:\n\n"Instruções para obter vazão de água recomendada: Para filtração adequada, acima de 100 kPa utilize o redutor de vazão que acompanha o produto, encaixando-o no filtro. Dica: Caso não saiba qual a pressão no ponto de uso do filtro, meça o tempo para encher com água um copo de 240 mL. Se o tempo for menor que 6 segundos, recomenda-se encaixar o redutor de vazão na base do filtro."\n\nNote e adote: a altura padrão de cada andar de um prédio é de 3 metros. Considere a água como um fluido ideal com densidade de 1000 kg/m³. A vazão de um fluido em regime de fluxo constante é dada pelo produto da velocidade do fluido pela área da seção reta do tubo de escoamento. Aceleração da gravidade: g = 10 m/s². 1 Pa = 1 N/m². Considere π ≈ 3.',
    figures: [fig('f02', 'Corte de um prédio. A caixa d\'água fica na laje, sobre o 12º andar; o ponto A é a superfície da água, a uma altura d da laje. O cano desce até o 4º andar, onde a torneira, no ponto B, fica à mesma altura d do piso. Cada andar tem 3 m, e h é a distância vertical entre A e B.')],
    subItems: [
      { letter: 'a', prompt: 'Calcule a força sobre um tampão de vedação colocado na ponta de um cano de 40 mm de diâmetro se a pressão da água no interior do cano neste local é de 100 kPa.' },
      { letter: 'b', prompt: 'Considere que uma torneira esteja instalada no 4º andar de um prédio de 12 andares (ponto B) e esteja conectada a uma caixa d\'água localizada na laje desse prédio (ponto A), conforme a figura. Calcule a distância vertical h e a diferença de pressão entre os pontos B e A.' },
      { letter: 'c', prompt: 'Para um filtro instalado em um apartamento de outro andar (sem o redutor de vazão), verifica-se que o tempo para encher um copo de 240 mL é de 5 s. Dado que o diâmetro da saída do filtro é de 4 mm, calcule a velocidade da água na saída do filtro (em m/s).' },
    ],
    modelAnswer: [
      'Item a: área = π·r² = 3 · (2 × 10⁻²)² = 1,2 × 10⁻³ m². F = P·A = 10⁵ · 1,2 × 10⁻³ = 120 N.',
      'Item b: do piso do 4º andar à laje sobre o 12º há 9 andares (do 4º ao 12º, contando os dois): 9 · 3 = 27 m. Como A está d acima da laje e B está d acima do piso, as duas alturas se compensam e h = 27 m. Δp = ρ·g·h = 1000 · 10 · 27 = 2,7 × 10⁵ Pa = 270 kPa.',
      'Item c: vazão = 240 × 10⁻⁶ m³ ÷ 5 s = 4,8 × 10⁻⁵ m³/s. Área = 3 · (2 × 10⁻³)² = 1,2 × 10⁻⁵ m². v = 4,8 × 10⁻⁵ ÷ (1,2 × 10⁻⁵) = 4 m/s.',
    ],
    suggestedMinutes: 14,
    note: nota('F02'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_f03',
    topicId: 'fis_ondulatoria',
    subject: 'Física',
    topic: 'Ondas estacionárias na corda do violoncelo',
    prompt: 'Considere uma mesma corda de violoncelo vibrando, em situações distintas, conforme os padrões de ondas estacionárias mostrados nos diagramas, em que a amplitude das vibrações, por clareza, está grandemente ampliada. No diagrama 1, a corda vibra no comprimento L mostrado na figura. No diagrama 2, a corda está pinçada a 2/3 do comprimento L, de modo que não há vibração no terço restante.',
    figures: [fig('f03', 'Dois violoncelos. No diagrama 1, a corda vibra em todo o comprimento L, com um único ventre entre as duas extremidades. No diagrama 2, um dedo prende a corda, e só o trecho de comprimento 2L/3 vibra, também com um único ventre.')],
    subItems: [
      { letter: 'a', prompt: 'Um aluno afirma que, por se tratar de padrões estacionários, a velocidade de propagação de uma onda qualquer na corda é nula. Essa afirmação é correta? Justifique a sua resposta.' },
      { letter: 'b', prompt: 'Considere agora a situação mostrada no diagrama 1. Se o comprimento L fosse de 60 cm, qual seria o comprimento de onda da vibração mostrada nesse diagrama?' },
      { letter: 'c', prompt: 'Suponha agora que a frequência da vibração da corda no padrão mostrado no diagrama 1 seja de 220 Hz. Determine a frequência de vibração da corda no padrão mostrado no diagrama 2.' },
    ],
    modelAnswer: [
      'Item a: não. A onda estacionária é a soma de duas ondas iguais que correm na corda em sentidos opostos, cada uma com velocidade diferente de zero, dada pela tração e pela densidade da corda. O que não se desloca é o padrão de nós e ventres.',
      'Item b: há um só ventre entre dois nós, ou seja, meio comprimento de onda: L = λ/2. λ = 2 · 60 = 120 cm.',
      'Item c: a corda e a tração são as mesmas, então v não muda. No diagrama 2, λ₂ = 2 · (2L/3) = (2/3)·λ₁. De v = λ·f: f₂ = f₁ · λ₁/λ₂ = 220 · 3/2 = 330 Hz.',
    ],
    suggestedMinutes: 10,
    note: nota('F03'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_f04',
    topicId: 'fis_termodinamica_gases',
    subject: 'Física',
    topic: 'Gás ideal: energia interna e equivalência massa-energia',
    prompt: 'Considere uma amostra de 2 mols de um gás monoatômico, em que cada átomo possui uma massa de aproximadamente 7 × 10⁻²⁴ gramas. O gás pode ser tratado como ideal.\n\nNote e adote: número de Avogadro: 6 × 10²³ mol⁻¹. Relação de Einstein: E = mc². Velocidade da luz no vácuo: 3 × 10⁸ m/s.',
    subItems: [
      { letter: 'a', prompt: 'Determine a massa total do gás na amostra, em gramas.' },
      { letter: 'b', prompt: 'A energia interna da amostra a uma temperatura de 300 K é de 7500 J. Quanta energia é preciso transferir para a amostra para que sua temperatura atinja 400 K?' },
      { letter: 'c', prompt: 'A descoberta de Einstein sobre a equivalência entre massa e energia é válida mesmo em fenômenos mais familiares, como o aquecimento de um fluido, embora, nesse caso, o efeito seja muito pequeno para ser perceptível. Nesse contexto, calcule a variação na massa da amostra de gás do enunciado quando ela experimenta um processo de expansão ao longo do qual recebe 13500 J de calor do entorno e realiza um trabalho de 4500 J.' },
    ],
    modelAnswer: [
      'Item a: 2 mol têm 2 · 6 × 10²³ = 1,2 × 10²⁴ átomos. Massa: 1,2 × 10²⁴ · 7 × 10⁻²⁴ = 8,4 g.',
      'Item b: a energia interna de um gás ideal é proporcional à temperatura absoluta: U₂ = 7500 · 400/300 = 10 000 J. É preciso transferir 10 000 − 7500 = 2500 J.',
      'Item c: pela primeira lei, ΔU = Q − W = 13 500 − 4500 = 9000 J. Δm = ΔU/c² = 9000 ÷ (9 × 10¹⁶) = 10⁻¹³ kg (10⁻¹⁰ g). A massa aumenta, mas de forma imperceptível.',
    ],
    suggestedMinutes: 10,
    note: nota('F04'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_f05',
    topicId: 'fis_eletrostatica',
    subject: 'Física',
    topic: 'Aproximação de Born-Oppenheimer num átomo clássico',
    prompt: 'Um período da vida do físico J. Robert Oppenheimer pouco retratado no recente filme Oppenheimer é o seu Doutorado na Alemanha sob a orientação de Max Born. Em 1927, eles publicaram um trabalho muito importante, que se tornaria uma das bases da física atômica e molecular. A chamada Aproximação de Born-Oppenheimer usa o fato de que a massa dos núcleos é muito maior que a massa dos elétrons para justificar um tratamento independente do movimento dos núcleos e o dos elétrons em átomos e moléculas.\n\nPara ilustrar a validade da aproximação, considere um modelo clássico para o átomo de hidrogênio composto de um próton de massa M e carga +e e um elétron de massa m e carga −e separados por uma distância D, como mostra a primeira figura.\n\nNos itens b e c, considere que as velocidades das cargas estão sempre em sentidos opostos e perpendiculares à linha que une os seus centros, como mostra a segunda figura. Considere também que a única força que atua sobre as partículas é a força elétrica entre elas, de modo que a quantidade de movimento total (ou momento linear total) do sistema é nula. Considere ainda que ambas as cargas estejam em movimento circular uniforme em torno do centro de massa do sistema, de modo que a distância entre as duas partículas não se altere.',
    figures: [
      fig('f05a', 'Primeira figura, sistema estático: à esquerda, o próton, de massa M e carga positiva; à direita, o elétron, de massa m e carga negativa. A distância entre os centros é D.'),
      fig('f05b', 'Segunda figura, sistema em movimento: a velocidade V do próton aponta para cima, e a velocidade v do elétron, representada por uma seta maior, aponta para baixo. As duas são perpendiculares à linha de comprimento D.'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Considerando o sistema inicialmente estático, desenhe os vetores das forças elétricas que atuam sobre as duas partículas.' },
      { letter: 'b', prompt: 'Sendo M/m = 1800, calcule a razão Δt_e/Δt_p entre os intervalos de tempo que o elétron e o próton, respectivamente, levam para percorrer um arco de circunferência de mesmo comprimento Δs.' },
      { letter: 'c', prompt: 'Na aproximação de Born-Oppenheimer, pode ser feita a hipótese de que o próton permanece em repouso enquanto o elétron gira em torno dele. Utilizando essa hipótese e supondo ainda que a trajetória do elétron seja uma circunferência de raio D, calcule a energia cinética do elétron em termos de e, de D e da constante eletrostática da Lei de Coulomb k₀.' },
    ],
    modelAnswer: [
      'Item a: duas setas sobre a linha que une os centros, uma apontando para a outra, porque cargas opostas se atraem: no próton, para a direita; no elétron, para a esquerda. As setas têm o mesmo comprimento, pois são um par ação e reação.',
      'Item b: a quantidade de movimento total é nula, então M·V_p = m·v_e e v_e/V_p = M/m = 1800. Para o mesmo arco, Δt = Δs/v: Δt_e/Δt_p = V_p/v_e = 1/1800 ≈ 5,6 × 10⁻⁴. O elétron é muito mais rápido, o que justifica tratar o próton como parado.',
      'Item c: a força elétrica faz o papel de centrípeta: k₀·e²/D² = m·v²/D, logo m·v² = k₀·e²/D. Energia cinética: K = m·v²/2 = k₀·e²/(2D).',
    ],
    suggestedMinutes: 14,
    note: nota('F05', 'No item b, o caderno escreve "pósitron" onde a figura e o contexto tratam do próton; a transcrição corrige.'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_f06',
    topicId: 'fis_eletromagnetismo',
    subject: 'Física',
    topic: 'Aurora polar: força magnética e emissão de fótons',
    prompt: 'O fenômeno da aurora polar, há muito tempo conhecido nos hemisférios norte e sul do planeta Terra, caracteriza-se por um brilho observado no céu em decorrência de colisões entre os átomos da atmosfera, predominantemente oxigênio e nitrogênio, e as partículas (prótons e elétrons) lançadas por erupções solares e canalizadas pelo campo magnético terrestre.\n\nAs diferentes cores observadas na aurora devem-se à emissão de fótons em processos de desexcitação de átomos presentes nas diferentes camadas da atmosfera. As cores mais comuns da luz associada a esses fótons são a verde e a vermelha, devido à predominância de oxigênio e nitrogênio nas altitudes de 200 km e 100 km, respectivamente.\n\nNote e adote: 1 eV = 1,6 × 10⁻¹⁹ J; massa do próton = 1,6 × 10⁻²⁷ kg; massa do elétron = 9 × 10⁻³¹ kg; carga do elétron = 1,6 × 10⁻¹⁹ C. Comprimento de onda da luz verde: λ = 500 nm. Energia de um fóton de frequência f: E = hf, onde h = 6 × 10⁻³⁴ J·s. Velocidade da luz no vácuo: 3 × 10⁸ m/s. Um processo de desexcitação atômica envolve a passagem de um elétron de um nível atômico de energia mais alta para outro de energia mais baixa.',
    subItems: [
      { letter: 'a', prompt: 'Determine a velocidade (em m/s) de um próton com energia cinética de 3,2 × 10⁻¹³ J.' },
      { letter: 'b', prompt: 'Considerando agora elétrons com velocidade de 1,6 × 10⁶ m/s e que descrevam órbitas circulares sob ação do campo magnético terrestre, cuja intensidade é de 10⁻⁴ T, calcule o módulo da força magnética atuando sobre cada elétron.' },
      { letter: 'c', prompt: 'Calcule (em joules) a variação da energia de um átomo quando este emite um fóton da cor verde.' },
    ],
    modelAnswer: [
      'Item a: K = m·v²/2, logo v = √(2K/m) = √(6,4 × 10⁻¹³ ÷ 1,6 × 10⁻²⁷) = √(4 × 10¹⁴) = 2 × 10⁷ m/s.',
      'Item b: a órbita é circular, então a velocidade é perpendicular ao campo: F = q·v·B = 1,6 × 10⁻¹⁹ · 1,6 × 10⁶ · 10⁻⁴ = 2,56 × 10⁻¹⁷ N.',
      'Item c: a energia do fóton é E = h·c/λ = 6 × 10⁻³⁴ · 3 × 10⁸ ÷ (5 × 10⁻⁷) = 3,6 × 10⁻¹⁹ J. O átomo perde essa energia: a variação tem módulo 3,6 × 10⁻¹⁹ J e sinal negativo.',
    ],
    suggestedMinutes: 10,
    note: nota('F06'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_q01',
    topicId: 'qui_estequiometria',
    subject: 'Química',
    topic: 'Ácido fosfórico: teor de fósforo, oxidação e diluição',
    prompt: 'O ácido fosfórico (H₃PO₄) é um importante produto químico usado na produção de fertilizantes, detergentes e na indústria alimentícia. A produção de H₃PO₄ pode ocorrer por dois processos distintos. No processo úmido, faz-se reagir rocha fosfática (Ca₅(PO₄)₃F) com ácido sulfúrico. Outra opção é oxidar o fósforo elementar (P₄) com oxigênio gasoso para formar o P₄O₁₀ e, em seguida, reagir essa espécie com água formando o ácido fosfórico.\n\nNote e adote, massas molares (g/mol): Ca₅(PO₄)₃F = 504; P₄O₁₀ = 284; P = 31.',
    subItems: [
      { letter: 'a', prompt: 'Considerando Ca₅(PO₄)₃F e P₄O₁₀, qual das duas espécies possui o maior teor de P em massa? Justifique a sua resposta mostrando os cálculos.' },
      { letter: 'b', prompt: 'Apresente a equação da reação global balanceada para a produção de ácido fosfórico a partir do P₄ e o número de oxidação do fósforo no reagente e no produto.' },
      { letter: 'c', prompt: 'Um volume de 10 mL de um refrigerante previamente desgaseificado foi adicionado em um balão volumétrico de 50 mL, que foi completado com água destilada. Essa solução foi analisada e obteve-se uma concentração de 0,2 g/L de ácido fosfórico. Considerando que o valor máximo de ácido fosfórico permitido em refrigerantes é de 0,07 g para cada 100 mL, a concentração de ácido fosfórico nesse refrigerante encontra-se dentro do limite permitido pela legislação? Justifique a sua resposta mostrando os cálculos.' },
    ],
    modelAnswer: [
      'Item a: o P₄O₁₀. Teor na rocha: 3 · 31 ÷ 504 = 93/504 ≈ 18%. Teor no P₄O₁₀: 4 · 31 ÷ 284 = 124/284 ≈ 44%.',
      'Item b: P₄ + 5 O₂ + 6 H₂O → 4 H₃PO₄. O fósforo passa de 0, no P₄ (substância simples), para +5, no H₃PO₄.',
      'Item c: não. A diluição foi de 10 para 50 mL, cinco vezes, então o refrigerante tinha 5 · 0,2 = 1,0 g/L. O limite é 0,07 g em 100 mL, ou 0,7 g/L. Como 1,0 > 0,7, está acima do permitido.',
    ],
    suggestedMinutes: 12,
    note: nota('Q01', 'O quadro da folha de respostas virou pergunta direta no item b.'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_q02',
    topicId: 'qui_organica_reacoes',
    subject: 'Química',
    topic: 'Intolerância à lactose, lactase e estrutura da sacarose',
    prompt: 'A intolerância à lactose é uma condição causada pela incapacidade de digerir a lactose, que é o açúcar do leite. Essa condição impede a quebra da lactose em dois monossacarídeos – os isômeros glicose e galactose.\n\nPara verificar essa condição, pode-se administrar lactose ao paciente e acompanhar a concentração de glicose no seu sangue (glicemia) ao longo do tempo.\n\nProdutos chamados "zero lactose" são tratados com lactase na sua produção. A lactase é a enzima que transforma lactose em glicose e galactose de forma a mitigar o efeito da lactose no organismo. A seguir, as tabelas nutricionais para o mesmo leite, em valores para uma porção de 100 mL.\n\nLeite não tratado com lactase: proteínas, 2,9 g; glicose, 0,3 g; galactose, 0,1 g; gorduras totais, 3,0 g; gorduras saturadas, 2,0 g; gorduras trans, 0 g.\n\nLeite tratado apenas com lactase ("zero lactose"): proteínas, 2,9 g; glicose, não informado; galactose, 2,1 g; gorduras totais, 3,0 g; gorduras saturadas, 2,0 g; gorduras trans, 0 g.',
    figures: [
      fig('q02a', 'Gráfico do item a: glicemia em função do tempo decorrido após a ingestão de lactose. A curva do paciente capaz de digerir lactose parte de um valor inicial, sobe e se aproxima de um patamar.'),
      fig('q02', 'Esquema do item c. (I) Lactose + H₂O → galactose + glicose: na lactose, os dois anéis de seis membros estão ligados por um átomo de oxigênio. (II) Sacarose, com a estrutura em branco, + H₂O → glicose, de anel de seis membros, + frutose, de anel de cinco membros.'),
    ],
    subItems: [
      { letter: 'a', prompt: 'No gráfico, é apresentada uma curva que representa a glicemia ao longo do tempo de um paciente capaz de digerir a lactose. Esboce, na mesma figura, a curva esperada em um exame positivo para intolerância à lactose, partindo-se da mesma glicemia inicial.' },
      { letter: 'b', prompt: 'Qual massa de glicose, em gramas, deveria ser informada na tabela nutricional do leite "zero lactose"? Justifique a sua resposta.' },
      { letter: 'c', prompt: 'A quebra da lactose em galactose e glicose, ilustrada em (I), ocorre de forma semelhante à quebra da sacarose, que produz glicose e frutose (II). Considerando o esquema, complete a estrutura da sacarose.' },
    ],
    modelAnswer: [
      'Item a: uma linha que sai do mesmo ponto inicial e fica praticamente horizontal, sempre abaixo da curva do paciente que digere. Sem quebrar a lactose, não há glicose nova para o intestino absorver, e a glicemia não sobe.',
      'Item b: 2,3 g. A lactase produziu 2,1 − 0,1 = 2,0 g de galactose. Cada lactose dá uma glicose e uma galactose, que são isômeros e têm a mesma massa molar, então também se formaram 2,0 g de glicose. Somando os 0,3 g que o leite já tinha, são 2,3 g.',
      'Item c: a glicose (anel de seis membros) e a frutose (anel de cinco membros) ficam unidas por um átomo de oxigênio, a ligação glicosídica. Ela se forma entre o OH do carbono 1 da glicose, à direita do anel, e o OH do carbono 2 da frutose, à esquerda do anel dela, com saída de uma molécula de água. Os outros grupos OH e CH₂OH continuam como no esquema.',
    ],
    suggestedMinutes: 15,
    note: nota('Q02', 'As tabelas nutricionais foram passadas para o texto. A resposta do item c é um desenho, aqui descrito em palavras.'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_q03',
    topicId: 'qui_solucoes',
    subject: 'Química',
    topic: 'Balão volumétrico: desvio, dilatação e pH na diluição',
    prompt: 'A quantificação de compostos químicos, em geral, é feita de maneira experimental, empregando instrumentos, como balões volumétricos, que estão sujeitos a erros intrínsecos. A figura da prova mostra um balão de 250 mL ao nível do menisco, com um desvio de 0,15 mL para mais ou para menos, em uma temperatura de 20 °C.\n\nCom base nessa informação, responda.',
    subItems: [
      { letter: 'a', prompt: 'A 20 °C, qual o desvio porcentual do volume desse balão?' },
      { letter: 'b', prompt: 'Considere que o balão está em equilíbrio térmico a 20 °C em um laboratório com temperatura controlada e foi preenchido com 250 mL de uma solução 0,1 mol/L de NaCl a 10 °C. Após o conjunto balão e solução atingirem novamente o equilíbrio térmico com o laboratório, a concentração da solução presente no balão será menor, maior ou igual a 0,1 mol/L? Justifique a sua resposta.' },
      { letter: 'c', prompt: 'Em outro balão volumétrico, com as mesmas especificações do balão mostrado na figura, foram adicionados 25 mL de uma solução de NaOH de concentração 0,1 mol/L. O balão foi completado com água até atingir o menisco. Qual a diferença de pH entre a solução inicial e a solução final? Justifique a sua resposta mostrando os cálculos.' },
    ],
    modelAnswer: [
      'Item a: 0,15 ÷ 250 = 0,0006 = 0,06%.',
      'Item b: menor. Ao aquecer de 10 °C para 20 °C, a solução se dilata: a quantidade de NaCl é a mesma, mas o volume aumenta, e a concentração, n/V, diminui um pouco.',
      'Item c: a solução inicial tem [OH⁻] = 10⁻¹ mol/L, pOH = 1 e pH = 13. A diluição, de 25 para 250 mL, é de dez vezes: [OH⁻] = 10⁻² mol/L, pOH = 2 e pH = 12. O pH cai 1 unidade.',
    ],
    suggestedMinutes: 10,
    note: nota('Q03', 'A foto do balão não foi reproduzida: o que ela informa (250 mL, ±0,15 mL, 20 °C) está no texto.'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_q04',
    topicId: 'qui_polaridade_geometria',
    subject: 'Química',
    topic: 'Pares de bases do DNA: Watson-Crick e Hoogsteen',
    prompt: 'As interações entre as bases nitrogenadas do DNA são fundamentais para a manutenção da vida. Normalmente, essas interações ocorrem por ligações de hidrogênio, conforme proposto no modelo de Watson-Crick. Entretanto, existe também o modelo de Hoogsteen. A interação entre as bases adenina (A) e timina (T) para a formação do par A-T para ambos os modelos está representada na primeira figura.\n\nO mecanismo de funcionamento de alguns fármacos para combate ao câncer, como os agentes alquilantes, depende da inserção de um grupo alquila nas bases de DNA, conforme representado esquematicamente na segunda figura para grupamentos amina das bases nitrogenadas.',
    figures: [
      fig('q04a', 'Primeira figura. À esquerda, as fórmulas da adenina, com um grupo NH₂ e um NH no anel, e da timina, com dois grupos C=O, dois NH e um CH₃. À direita, o equilíbrio de constante K entre o par Watson-Crick, escrito como reagente, e o par Hoogsteen, escrito como produto. Nos dois pares, a adenina e a timina se aproximam por um contato N–H···O e um contato N···H–N.'),
      fig('q04b', 'Segunda figura: a amina presente nas bases, R′–NH–R″ (R′ = C; R″ = C ou H), reage com o agente alquilante Br–R¹ e forma a amina alquilada pela cadeia R¹ e HBr.'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Nas estruturas representadas, identifique (circule) as interações que são responsáveis por manter essas bases pareadas.' },
      { letter: 'b', prompt: 'Considerando que esses dois tipos de pareamento estão em equilíbrio e que, comumente, o pareamento de Watson-Crick é predominante, a constante de equilíbrio K do processo representado é menor, maior ou igual a 1? Justifique a sua resposta.' },
      { letter: 'c', prompt: 'A molécula de adenina consumiria mais, menos ou a mesma quantidade de agente alquilante do que a timina consumiria para bloquear todos os seus grupos suscetíveis à reação de alquilação ilustrada? Considere um rendimento de 100% e justifique a sua resposta com base nas diferenças estruturais entre as moléculas.' },
    ],
    modelAnswer: [
      'Item a: em cada par, duas ligações de hidrogênio. Uma vai do H do grupo NH₂ da adenina ao O de um C=O da timina (N–H···O). A outra vai do H do NH da timina a um N do anel da adenina (N–H···N). No par Watson-Crick, esse N é do anel de seis membros; no Hoogsteen, é do anel de cinco.',
      'Item b: menor que 1. O par Hoogsteen é o produto e o Watson-Crick, o reagente: K = [Hoogsteen]/[Watson-Crick]. Como predomina o Watson-Crick, o denominador é maior.',
      'Item c: mais. A adenina tem grupos amina com hidrogênio substituível: o NH₂ e o NH do anel. Na timina, os dois NH são vizinhos de grupos C=O, ou seja, são amidas, e não sofrem a reação ilustrada.',
    ],
    suggestedMinutes: 14,
    note: nota('Q04'),
  },
  {
    ...base,
    id: 'disc_fuvest_2024_q05',
    topicId: 'qui_equilibrio',
    subject: 'Química',
    topic: 'Monóxido de carbono: hemoglobina, sensor e garagem',
    prompt: 'O motor de um automóvel produz monóxido de carbono (CO) à taxa de, aproximadamente, 200 g de CO por hora. O CO é tóxico pois compete com o O₂ para se ligar à hemoglobina (Hb), formando HbCO, que impede o transporte de oxigênio pela oxi-hemoglobina (HbO₂). Por esse motivo, em alguns países, é comum a instalação de sensores para a detecção de CO em garagens fechadas. Cabe destacar que esse gás não reage com o O₂ atmosférico em condições normais, de modo que o CO pode se acumular e atingir concentrações letais.',
    subItems: [
      { letter: 'a', prompt: 'Explique, com base no equilíbrio HbCO + O₂ ⇌ HbO₂ + CO, por que o tratamento para intoxicação por CO é administrar oxigênio em alta concentração aos pacientes.' },
      { letter: 'b', prompt: 'Uma forma de detectar CO é pelo uso de um sensor colorimétrico. Quando exposto ao CO, um dos sais presentes no sensor sofre redução, mudando de cor, enquanto o CO é oxidado a CO₂, conforme representado: CO + Sal (forma oxidada) → CO₂ + Sal (forma reduzida). Com base no processo descrito e na reação apresentada, é correto afirmar que o sal atua como catalisador da reação de oxidação do CO a CO₂? Justifique a sua resposta.' },
      { letter: 'c', prompt: 'Suponha que um carro foi deixado ligado em uma garagem com 6,0 m de comprimento, 4,0 m de largura e 2,0 m de altura, sem ventilação. Quantas horas levaria para a produção de CO atingir a concentração tóxica de 10 mg/L? Justifique a sua resposta mostrando os cálculos.' },
    ],
    modelAnswer: [
      'Item a: o O₂ é reagente do equilíbrio. Aumentar sua concentração desloca o equilíbrio para a direita (princípio de Le Chatelier): o CO se solta da hemoglobina e é eliminado na respiração, e volta a se formar HbO₂, que transporta oxigênio.',
      'Item b: não. O catalisador participa da reação, mas é regenerado e termina igual. Aqui o sal é consumido: ele se reduz, oxidando o CO, e vira outra espécie. É reagente, o agente oxidante.',
      'Item c: volume = 6 · 4 · 2 = 48 m³ = 48 000 L. Massa de CO para 10 mg/L: 48 000 · 0,010 g = 480 g. Tempo: 480 ÷ 200 = 2,4 h.',
    ],
    suggestedMinutes: 12,
    note: nota('Q05', 'A foto do detector não foi reproduzida, por não ser necessária para resolver.'),
  },
  {
    ...base,
    id: 'disc_fuvest_qui_2024',
    topicId: 'qui_equilibrio',
    subject: 'Química',
    topic: 'Equilíbrio químico — intemperismo e acidificação dos oceanos',
    prompt: 'Alguns minerais alcalinos, quando em contato com soluções ácidas, sofrem intemperismo, como representado a seguir.\n\n• Anortita (CaAl₂Si₂O₈), ponto de fusão 1550 °C: CaAl₂Si₂O₈(s) + 2 H⁺(aq) + H₂O(l) → Ca²⁺(aq) + Al₂Si₂O₅(OH)₄(s)\n• Olivina (FeMgSiO₄), ponto de fusão 1200 °C: FeMgSiO₄(s) + 4 H⁺(aq) → Fe²⁺(aq) + Mg²⁺(aq) + H₄SiO₄(s)\n• Albita (NaAlSi₃O₈), ponto de fusão 1100 °C: NaAlSi₃O₈(s) + H⁺(aq) + 9/2 H₂O(l) → Na⁺(aq) + 2 H₄SiO₄(s) + 1/2 Al₂Si₂O₅(OH)₄(s)\n\nCom base nas informações sobre os minerais, responda às questões.',
    subItems: [
      { letter: 'a', prompt: 'A propensão ao intemperismo desses minerais por soluções ácidas é regida pela razão Si:O, sendo que, quanto menor a razão, maior a propensão ao intemperismo. Considerando a razão Si:O dos minerais e a estequiometria das reações, qual dos minerais apresentados teria maior capacidade de neutralizar uma mesma quantidade de chuva ácida?' },
      { letter: 'b', prompt: 'A queima de combustíveis fósseis e consequente emissão de CO₂ na atmosfera tem resultado na acidificação dos oceanos, pois o CO₂ atmosférico governa o equilíbrio do carbonato na água do mar, conforme a reação CO₂(g) + H₂O(l) ⇌ H⁺(aq) + HCO₃⁻(aq). Seria possível remover CO₂ da atmosfera dispersando grandes quantidades de minerais alcalinos no oceano? Explique sua resposta com base nos equilíbrios químicos das reações.' },
      { letter: 'c', prompt: 'Esses minerais são considerados rochas ígneas, ou seja, são o resultado do resfriamento e solidificação do magma. A formação de cada mineral ocorre por um processo de separação chamado de cristalização fracionada. Considerando o ponto de fusão de cada mineral, apresente a ordem de cristalização dos minerais com o resfriamento do magma. Justifique a sua resposta.' },
    ],
    modelAnswer: [
      'Item a: a olivina. As razões Si:O são: anortita, 2/8 = 1/4; olivina, 1/4; albita, 3/8. A albita é a menos propensa. Anortita e olivina empatam na razão, mas 1 mol de olivina consome 4 mol de H⁺, contra 2 mol da anortita (e 1 mol da albita).',
      'Item b: sim. Ao reagir, os minerais consomem o H⁺ da água do mar. Com menos H⁺, o equilíbrio CO₂ + H₂O ⇌ H⁺ + HCO₃⁻ se desloca para a direita, e mais CO₂ da atmosfera se dissolve e vira HCO₃⁻.',
      'Item c: primeiro a anortita (1550 °C), depois a olivina (1200 °C) e por último a albita (1100 °C). No resfriamento, cada mineral se solidifica ao chegar à sua temperatura de fusão, e a mais alta é alcançada primeiro.',
    ],
    suggestedMinutes: 14,
    note: nota('Q06', 'A tabela foi passada para o texto.'),
  },
];

export const FUVEST_2024_CIENCIAS_IDS = [
  'disc_fuvest_2024_b01', 'disc_fuvest_2024_b02', 'disc_fuvest_bio_2024', 'disc_fuvest_2024_b04', 'disc_fuvest_2024_b05', 'disc_fuvest_2024_b06',
  'disc_fuvest_fis_2024', 'disc_fuvest_2024_f02', 'disc_fuvest_2024_f03', 'disc_fuvest_2024_f04', 'disc_fuvest_2024_f05', 'disc_fuvest_2024_f06',
  'disc_fuvest_2024_q01', 'disc_fuvest_2024_q02', 'disc_fuvest_2024_q03', 'disc_fuvest_2024_q04', 'disc_fuvest_2024_q05', 'disc_fuvest_qui_2024',
] as const;

// Unifesp 2021, 2º dia (UFSP2001): as 20 discursivas do caderno oficial, com
// respostas-modelo escritas e calculadas do zero.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unifesp/2021/2dia/unifesp2021_2dia_prova.pdf';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unifesp-2021/q${String(n).padStart(2, '0')}.webp`), alt }];
const base = { board: 'Unifesp', year: 2021, sourceUrl: SRC } as const;

export const unifesp2021Discursive: DiscursiveQuestion[] = [
  {
    ...base, id: 'disc_unifesp_2021_q01', topicId: 'bio_microbiologia', subject: 'Biologia',
    topic: 'Entamoeba histolytica: osmose, contágio e anemia',
    prompt: 'Algumas amebas podem causar doenças ao ser humano. A Entamoeba histolytica geralmente convive bem com nossa espécie, não causando disfunções orgânicas, mas, em determinadas condições, ela se torna patogênica e causa a amebíase, que pode provocar diarreia, anemia e até a morte. (www.invivo.fiocruz.br. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Caso a ameba Entamoeba histolytica fosse inserida em um recipiente com água marinha, ela não sobreviveria. Por que isso ocorre?' },
      { letter: 'b', prompt: 'Cite a fase do ciclo de vida da Entamoeba histolytica na qual ocorre o contágio do ser humano. Explique por que pessoas com quadros mais graves de amebíase podem desenvolver anemia.' },
    ],
    modelAnswer: [
      'Item a: a água do mar é hipertônica em relação ao citoplasma da ameba. A célula perde água por osmose, desidrata, murcha e morre.',
      'Item b: a fase de cisto, ingerido com água ou alimentos contaminados. Nos quadros graves, os trofozoítos invadem a parede do intestino grosso, destroem o tecido e formam úlceras que sangram; além disso, fagocitam hemácias. A perda contínua de sangue leva à anemia.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2021_q02', topicId: 'bio_estrutura_fisio_celular', subject: 'Biologia',
    topic: 'Síndrome de Kartagener: cílios, flagelos e fertilidade',
    prompt: 'A síndrome de Kartagener é um distúrbio genético que impede a síntese da proteína dineína, necessária à função dos microtúbulos. Sem a dineína, algumas estruturas celulares não se movimentam, como aquelas presentes nas vias respiratórias, nas paredes da tuba uterina e nos espermatozoides, causando prejuízos à eliminação de muco pelos brônquios e à fertilidade masculina e feminina.',
    subItems: [
      { letter: 'a', prompt: 'Cite as duas estruturas celulares, uma presente nas vias respiratórias e outra nos espermatozoides, que têm o movimento prejudicado pela falta da dineína.' },
      { letter: 'b', prompt: 'Por que uma mulher portadora da síndrome de Kartagener tem maior chance de desenvolver uma gravidez na tuba uterina? Explique como a medicina reprodutiva pode fazer com que um homem com essa síndrome seja pai.' },
    ],
    modelAnswer: [
      'Item a: cílios, nas vias respiratórias, e flagelo, nos espermatozoides.',
      'Item b: os cílios da tuba uterina ajudam a levar o embrião até o útero. Sem o batimento deles, o embrião demora a avançar e pode se implantar na própria tuba. O homem produz espermatozoides que não nadam, mas têm material genético: na fertilização in vitro, um deles pode ser injetado no citoplasma do ovócito II (injeção intracitoplasmática), e o embrião é transferido para o útero.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2021_q03', topicId: 'bio_metabolismo_energetico', subject: 'Biologia',
    topic: 'Hemácia adulta: hemoglobina e produção de ATP sem oxigênio',
    prompt: 'Ao longo da diferenciação de uma hemácia a partir do eritroblasto, a célula sintetiza hemoglobinas, perde seu núcleo e organelas e migra para a corrente sanguínea. No citoplasma de uma hemácia humana adulta existem cerca de 250 milhões de moléculas de hemoglobina. O gráfico do item b mostra três possíveis variações no consumo de gás oxigênio ao longo do tempo: a curva 1 é constante; a curva 2 sobe e depois cai; a curva 3 cai continuamente.',
    figures: fig(3, 'Gráfico do consumo de gás oxigênio pelo tempo com três curvas: 1 constante, 2 sobe e desce, 3 decrescente'),
    subItems: [
      { letter: 'a', prompt: 'Cite a organela responsável pela produção de hemoglobina no eritroblasto. Em que local do corpo humano adulto são produzidos os eritroblastos?' },
      { letter: 'b', prompt: 'Suponha um experimento em que uma hemácia adulta foi colocada em um tubo de ensaio e mantida fechada em contato com certo volume de gás oxigênio. O volume de gás oxigênio foi monitorado, visando verificar o consumo desse gás na síntese de ATP. Considere o gráfico, que ilustra três possíveis variações no consumo de gás oxigênio durante o experimento. Qual curva do gráfico representa o consumo de gás oxigênio utilizado no processo metabólico realizado pela hemácia adulta para sintetizar ATP? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: o ribossomo, onde são sintetizadas as cadeias polipeptídicas da globina. Os eritroblastos são produzidos na medula óssea vermelha.',
      'Item b: a curva 1, sem variação. A hemácia adulta não tem mitocôndrias e não faz respiração aeróbia: produz ATP por fermentação láctica, no citosol, sem usar O₂. O oxigênio se liga à hemoglobina para ser transportado, mas não é consumido na síntese de ATP.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2021_q04', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Incêndio no Pantanal: comensalismo e ciclo do nitrogênio',
    prompt: 'O incêndio no Pantanal está devastando a fazenda São Francisco do Perigara, santuário que concentra 15% da população livre da espécie de arara-azul Anodorhynchus hyacinthinus, ameaçada de extinção. A propriedade já perdeu 70% dos cerca de 25 mil hectares, quase tudo vegetação nativa. O motivo da concentração de araras na fazenda era a associação entre esses animais, o acuri (Attalea phalerata, tipo de palmeira que produz frutos com polpa) e os bois. Antes das queimadas era comum ver as araras perto dos bois para se alimentar. O gado vai para a mata, come a polpa do acuri e deixa o fruto disperso no chão, que é comido pelas araras-azuis. O incêndio está provocando um impacto enorme sobre a flora e a fauna do Pantanal e poderá comprometer a fertilidade do solo, com prejuízo à produção agrícola local e à produção das plantas forrageiras que alimentam o gado. (Folha de S.Paulo, 17.08.2020. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Cite a relação ecológica que ocorre entre o gado e as araras-azuis. Na teia alimentar da qual essas espécies fazem parte, qual é o nível trófico ocupado pelas araras-azuis?' },
      { letter: 'b', prompt: 'O fogo interrompe drasticamente quase todas as etapas do ciclo do nitrogênio e, consequentemente, reduz a produção agrícola. Explique como o fogo interrompe as etapas do ciclo do nitrogênio e qual a relação disso com a baixa produção agrícola.' },
    ],
    modelAnswer: [
      'Item a: comensalismo: as araras aproveitam o fruto que o gado deixa, sem prejudicá-lo nem beneficiá-lo. Elas comem frutos: são consumidoras primárias e ocupam o 2º nível trófico.',
      'Item b: o fogo mata os microrganismos do solo que fazem a fixação, a amonificação e a nitrificação (bactérias fixadoras, decompositores e bactérias nitrificantes). Sem eles, o solo fica pobre em amônio e nitrato, as formas que as plantas absorvem. Com menos nitrogênio, elas produzem menos aminoácidos, proteínas, ácidos nucleicos e clorofila, crescem menos e a produção cai.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2021_q05', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Sistemas ABO e Rh: heredograma e transfusão',
    prompt: 'Analise o heredograma no qual estão indicados os tipos sanguíneos do casal Gustavo e Talita e de sua filha Aline, de acordo com os sistemas ABO e Rh. Gustavo é B–, filho de mãe AB+ e pai B–. Talita é A+, filha de mãe O– e pai AB+, e tem um irmão A– e uma irmã B–. Aline é A–.',
    figures: fig(5, 'Heredograma com os tipos sanguíneos dos avós, de Gustavo (B–), de Talita (A+), dos irmãos de Talita e de Aline (A–)'),
    subItems: [
      { letter: 'a', prompt: 'A presença ou não dos tipos de aglutinogênios nas hemácias, que são determinados geneticamente, permite identificar os grupos sanguíneos para o sistema ABO e Rh. Indique o genótipo da irmã de Talita quanto ao sistema ABO. Qual característica fenotípica impede Talita de gerar um filho com eritroblastose fetal?' },
      { letter: 'b', prompt: 'Suponha que Aline necessite de uma transfusão de sangue e que seu pai, sua mãe e a avó materna tenham se prontificado a doar sangue a ela. Se a transfusão fosse realizada, o sangue recebido de qual dessas três pessoas doadoras teria suas hemácias aglutinadas de imediato? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: Iᴮi: recebeu Iᴮ do pai (AB) e i da mãe (O). Talita é Rh positivo: tem o fator Rh nas hemácias e, por isso, não produz anticorpos anti-Rh, que causam a eritroblastose fetal.',
      'Item b: o do pai, B–. Aline é do grupo A e já tem aglutininas anti-B no plasma, que se ligariam ao aglutinogênio B dessas hemácias. A avó, O–, não tem aglutinogênios A, B nem Rh. A mãe, A+, tem o fator Rh, mas Aline, Rh negativo, só produz anti-Rh depois de sensibilizada, e a reação não seria imediata.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2021_q06', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Silvita: ligação iônica e K₂O equivalente',
    prompt: 'O potássio é um nutriente mineral essencial no metabolismo dos seres vivos e elemento químico básico na composição de fertilizantes do tipo NPK, mistura de compostos à base de nitrogênio, fósforo e potássio. A silvita (KCl), um dos minérios de potássio, é importante fonte de matéria-prima para a produção de fertilizantes, porque possui a maior porcentagem de potássio em uma forma química de fácil extração. Convencionalmente, a porcentagem em massa de potássio em fertilizantes é expressa como “K₂O equivalente”, mesmo que o composto presente seja o KCl, exigindo que sejam feitos cálculos que relacionem as massas de potássio no K₂O e no KCl. Teores equivalentes na silvita (% em massa): K, 52; KCl, 100; K₂O, 63. (http://mineralis.cetem.gov.br. Adaptado.) Massas molares (g/mol): O = 16; Cl = 35,5; K = 39. Número atômico do K = 19.',
    subItems: [
      { letter: 'a', prompt: 'Qual tipo de ligação química está presente na silvita? Escreva a distribuição eletrônica em camadas do elemento potássio na forma em que se apresenta na silvita.' },
      { letter: 'b', prompt: 'Demonstre que 100% de KCl correspondem, aproximadamente, às porcentagens em massa de K e de K₂O informadas na tabela.' },
    ],
    modelAnswer: [
      'Item a: ligação iônica, entre K⁺ e Cl⁻. O potássio está como K⁺, com 18 elétrons: K = 2, L = 8, M = 8.',
      'Item b: massa molar do KCl = 74,5 g/mol. K: 39/74,5 ≈ 0,52 = 52%. Para o K₂O, conserva-se o potássio: 2 mol de KCl (149 g) correspondem a 1 mol de K₂O (94 g). 94/149 ≈ 0,63 = 63%.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2021_q07', topicId: 'qui_radioatividade', subject: 'Química',
    topic: 'Irídio: isótopos, ligação metálica e curva de decaimento',
    prompt: 'O irídio é um metal muito denso, que possui diversas aplicações, como em contatos elétricos, em agulhas de injeção e em próteses odontológicas. Esse elemento apresenta dois isótopos naturais, Ir-191 e Ir-193, cujas abundâncias na natureza são, respectivamente, 37,3% e 62,7%. O irídio também apresenta diversos radioisótopos artificiais, sendo um deles o Ir-192, emissor de partículas β⁻ e radiação gama, que é empregado no tratamento de pacientes com câncer. A meia-vida desse radioisótopo é de 74 dias, aproximadamente. Números atômicos: Ir = 77; Pt = 78.',
    subItems: [
      { letter: 'a', prompt: 'Calcule o número de nêutrons do isótopo natural mais abundante do irídio. Assim como os demais metais, o irídio é bom condutor de eletricidade devido a uma característica da estrutura metálica. Qual é essa característica?' },
      { letter: 'b', prompt: 'Escreva a equação que representa o decaimento do irídio-192. Construa a curva que representa o decaimento radioativo do Ir-192. Se responder por texto, indique os eixos e os pontos da curva.' },
    ],
    modelAnswer: [
      'Item a: o mais abundante é o Ir-193: 193 – 77 = 116 nêutrons. O metal conduz porque tem elétrons livres (deslocalizados), que se movem entre os cátions da rede.',
      'Item b: ¹⁹²₇₇Ir → ¹⁹²₇₈Pt + ⁰₋₁β + γ. Curva: massa ou atividade (%) no eixo vertical e tempo (dias) no horizontal; exponencial decrescente que passa por (0; 100), (74; 50), (148; 25), (222; 12,5) e (296; 6,25), aproximando-se de zero sem tocar o eixo.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2021_q08', topicId: 'qui_termoquimica', subject: 'Química',
    topic: 'Rótulo de refrigerante: sódio, energia e entalpia de combustão',
    prompt: 'Analise as seguintes informações nutricionais contidas no rótulo de um refrigerante. Valores nutricionais em 350 mL (1 lata): valor energético, 613 kJ; açúcares, 36 g; sódio, 27 mg. Massas molares (g/mol): H = 1; C = 12; O = 16; Na = 23.',
    subItems: [
      { letter: 'a', prompt: 'Represente a forma química em que o elemento sódio está presente no refrigerante. Calcule a concentração de sódio na bebida em mol/L.' },
      { letter: 'b', prompt: 'Sabendo que o calor específico da água é 4,18 kJ·kg⁻¹·ºC⁻¹, estime a massa de água que pode ser aquecida de 20 ºC a 50 ºC com a energia térmica correspondente ao valor energético de 350 mL desse refrigerante. Considerando que o único açúcar presente no refrigerante seja o açúcar comum (sacarose, C₁₂H₂₂O₁₁) e que o valor energético desse refrigerante seja devido apenas a esse carboidrato, estime, a partir dos dados da tabela, qual é a entalpia de combustão completa desse açúcar em kJ/mol.' },
    ],
    modelAnswer: [
      'Item a: Na⁺(aq). n = 27 × 10⁻³/23 ≈ 1,17 × 10⁻³ mol em 0,350 L: concentração ≈ 3,4 × 10⁻³ mol/L.',
      'Item b: m = Q/(c·Δθ) = 613/(4,18 × 30) ≈ 4,9 kg de água. Sacarose: 342 g/mol; 36/342 ≈ 0,105 mol libera 613 kJ. Por mol: 613 × 342/36 ≈ 5.824 kJ. ΔH ≈ –5,8 × 10³ kJ/mol, negativa porque a combustão libera energia.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2021_q09', topicId: 'qui_oxirreducao', subject: 'Química',
    topic: 'Análise de cálcio: Kps, balanceamento e volume de CO₂',
    prompt: 'Um dos métodos para análise quantitativa de íons cálcio em uma solução aquosa envolve as seguintes etapas: 1. Precipitação de íons cálcio por reação com íons oxalato em excesso: Ca²⁺(aq) + C₂O₄²⁻(aq) ⇌ CaC₂O₄(s). 2. Filtração do precipitado formado seguida de lavagem. 3. Reação do precipitado formado com ácido sulfúrico, produzindo ácido oxálico: CaC₂O₄(s) + H₂SO₄(aq) ⇌ composto X + H₂C₂O₄(aq). 4. Titulação do ácido oxálico com KMnO₄ em meio ácido, de acordo com a equação parcialmente balanceada: 2 KMnO₄(aq) + 3 H₂SO₄(aq) + __ H₂C₂O₄(aq) → __ K₂SO₄(aq) + __ MnSO₄(aq) + __ CO₂(g) + __ H₂O(l).',
    subItems: [
      { letter: 'a', prompt: 'Escreva a expressão do Kps (constante do produto de solubilidade) para o oxalato de cálcio. Escreva o nome do produto da etapa 3 identificado como composto X.' },
      { letter: 'b', prompt: 'Reescreva a equação da etapa 4 completando o balanceamento. Sabendo que o volume molar de gás nas CATP é igual a 25 L/mol, calcule o volume de CO₂, medido nessas condições, que é obtido pela reação completa de 0,01 mol de permanganato de potássio.' },
    ],
    modelAnswer: [
      'Item a: Kps = [Ca²⁺]·[C₂O₄²⁻]. X é o sulfato de cálcio, CaSO₄.',
      'Item b: 2 KMnO₄ + 3 H₂SO₄ + 5 H₂C₂O₄ → 1 K₂SO₄ + 2 MnSO₄ + 10 CO₂ + 8 H₂O. O Mn vai de +7 a +2 (2 × 5 = 10 elétrons) e o C, de +3 a +4 (10 átomos × 1 = 10 elétrons). 2 mol de KMnO₄ formam 10 mol de CO₂: 0,01 mol forma 0,05 mol, ou 0,05 × 25 = 1,25 L.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2021_q10', topicId: 'qui_organica_reacoes', subject: 'Química',
    topic: 'Síntese da vitamina C: éster, isomeria e redução',
    prompt: 'A sequência de reações representada no esquema resume etapas de um dos processos de obtenção de ácido L-ascórbico (vitamina C) a partir da glicose: D-glicose → (+ H₂/Ni) sorbitol → (– 2[H], Acetobacter) L-sorbose → (+ O₂/Pt) ácido L-ascórbico, que está em equilíbrio, por perda e ganho de água, com o ácido 2-ceto-L-gulônico. (Fernanda A. D. Ito e Iara L. R. Gonçalves. Método para a produção de ácido 2-ceto-L-gulônico. Adaptado.)',
    figures: fig(10, 'Fórmulas estruturais de D-glicose, sorbitol, L-sorbose, ácido L-ascórbico e ácido 2-ceto-L-gulônico, com os reagentes de cada etapa'),
    subItems: [
      { letter: 'a', prompt: 'Dê o nome da substância que possui um grupo funcional éster. Quais substâncias, entre as representadas no esquema, são isômeras entre si?' },
      { letter: 'b', prompt: 'Dê o nome do composto que sofre redução na sequência de reações. Indique, na fórmula do ácido L-ascórbico, os dois átomos de carbono assimétrico.' },
    ],
    modelAnswer: [
      'Item a: o ácido L-ascórbico, que tem um éster cíclico (lactona). São isômeras a D-glicose e a L-sorbose: as duas têm fórmula C₆H₁₂O₆, e uma é aldeído e a outra, cetona (isomeria de função).',
      'Item b: a D-glicose: o grupo aldeído recebe H₂ e vira álcool, formando sorbitol. Carbonos assimétricos do ácido L-ascórbico: o CH do anel, ligado ao O do éster, a um C da dupla e à cadeia lateral; e o CH–OH da cadeia lateral, vizinho ao anel. Cada um tem quatro grupos diferentes.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2021_q11', topicId: 'fis_energia', subject: 'Física',
    topic: 'Gato no telhado: energia potencial e lançamento vertical',
    prompt: 'Um gato encontra-se parado na beirada de um telhado, observando alguns pássaros. A beirada do telhado está a 5 m do chão, a massa do gato é 3 kg, a aceleração da gravidade vale 10 m/s² e a resistência do ar é desprezível. Determine:',
    subItems: [
      { letter: 'a', prompt: 'a energia potencial gravitacional que o gato possui quando se encontra em repouso na beirada do telhado e o módulo da velocidade com a qual ele chegaria ao chão se acidentalmente sofresse uma queda livre, após pisar em uma telha solta.' },
      { letter: 'b', prompt: 'o tempo de permanência do gato no ar, supondo que, na tentativa frustrada de apanhar um pássaro em voo, o gato salte verticalmente para cima com velocidade inicial de 4 m/s, subindo e voltando para o ponto inicial de seu salto, na beirada do telhado.' },
    ],
    modelAnswer: [
      'Item a: em relação ao chão: Ep = m·g·h = 3 × 10 × 5 = 150 J. Na queda ela vira energia cinética: 150 = 3v²/2, logo v = 10 m/s.',
      'Item b: na subida a velocidade cai de 4 m/s a zero: t = 4/10 = 0,4 s. A descida até o mesmo nível dura o mesmo. Total: 0,8 s.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unifesp_2021_q12', topicId: 'fis_leis_newton', subject: 'Física',
    topic: 'Jipe e reboque: tração no engate e plano inclinado',
    prompt: 'Um reboque com uma lancha, de massa total 500 kg, é engatado a um jipe, de massa 2.000 kg, sobre um terreno plano e horizontal. Em seguida, o motorista aciona o motor do jipe, que passa a aplicar uma força constante sobre o conjunto jipe-reboque-lancha, acelerando-o sobre o terreno plano. Depois, o conjunto é estacionado em uma rampa, como mostra a figura 2 do caderno, em que o jipe está no alto e o reboque, embaixo.',
    figures: fig(12, 'Figura 2: jipe, reboque e lancha estacionados em marcha à ré sobre uma rampa inclinada de um ângulo θ'),
    subItems: [
      { letter: 'a', prompt: 'Sabendo que a força aplicada pelo motor do jipe ao conjunto jipe-reboque-lancha tem intensidade 5.000 N, e desprezando eventuais atritos em engrenagens e eixos, determine a intensidade da força de tração no ponto de engate do reboque ao jipe, considerando o momento em que o jipe inicia seu movimento.' },
      { letter: 'b', prompt: 'Preparando-se para levar a lancha à água, o motorista estaciona o conjunto jipe-reboque-lancha em posição de marcha à ré sobre uma rampa plana e inclinada de um ângulo θ em relação à horizontal, conforme figura 2. Desenhe os vetores que representam as forças que atuam sobre o conjunto jipe-reboque-lancha estacionado na rampa, nomeando cada uma dessas forças e considerando o conjunto como um corpo único (se responder por texto, descreva direção e sentido de cada uma). Em seguida, determine a intensidade da força de atrito que mantém o conjunto em repouso. Utilize g = 10 m/s², sen θ = 0,6 ou cos θ = 0,8.' },
    ],
    modelAnswer: [
      'Item a: aceleração do conjunto: 5.000/(2.000 + 500) = 2 m/s². No reboque com a lancha, só a tração atua na horizontal: T = 500 × 2 = 1.000 N.',
      'Item b: peso, vertical para baixo; força normal, perpendicular à rampa e para fora dela; força de atrito estático, paralela à rampa e para cima. No repouso, o atrito equilibra a componente do peso ao longo da rampa: Fat = m·g·sen θ = 2.500 × 10 × 0,6 = 15.000 N.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2021_q13', topicId: 'fis_termodinamica_gases', subject: 'Física',
    topic: 'Ciclo de uma máquina térmica no diagrama P × V',
    prompt: 'Analise o diagrama que representa o ciclo de transformações sofridas por um gás ideal em uma máquina térmica. Sabe-se que no ponto C a temperatura do gás é de 800 K. No diagrama: A tem volume 0,5 × 10⁻³ m³ e pressão 8 × 10⁵ Pa; B tem volume 2,5 × 10⁻³ m³ e pressão 2 × 10⁵ Pa; C tem volume 0,5 × 10⁻³ m³ e pressão 2 × 10⁵ Pa. O ciclo é A → B → C → A.',
    figures: fig(13, 'Diagrama P × V do ciclo ABCA: expansão de A a B, compressão isobárica de B a C e aquecimento isovolumétrico de C a A'),
    subItems: [
      { letter: 'a', prompt: 'Qual é a temperatura do gás no ponto A, em graus Celsius?' },
      { letter: 'b', prompt: 'Qual será a variação da energia interna do gás ao longo do ciclo completo A → B → C → A? Calcule o valor absoluto do trabalho realizado na compressão do gás.' },
    ],
    modelAnswer: [
      'Item a: de C a A o volume é constante: P/T é constante. T_A = 800 × 8/2 = 3.200 K = 3.200 – 273 = 2.927 ºC.',
      'Item b: zero: o gás volta à mesma temperatura, e a energia interna de um gás ideal depende só dela. A compressão é B → C, a pressão constante: |W| = 2 × 10⁵ × (2,5 – 0,5) × 10⁻³ = 400 J.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2021_q14', topicId: 'fis_optica_geometrica', subject: 'Física',
    topic: 'Raio de luz em três blocos: Snell e ângulo limite',
    prompt: 'Três blocos em formato de paralelepípedo retângulo, numerados de 1 a 3, são empilhados conforme mostra a figura. Os blocos são feitos de substâncias transparentes, de índices de refração absolutos n₁, n₂ e n₃, respectivamente. A figura mostra uma visão lateral desse empilhamento, uma malha quadriculada para referência e a trajetória de um raio de luz monocromática que segue paralela ao plano das faces exibidas. Na malha, o raio avança 4 quadrados na horizontal e 3 na vertical no meio 1, e 3 na horizontal e 4 na vertical no meio 2; ao chegar ao meio 3, segue rente à superfície de separação.',
    figures: fig(14, 'Malha quadriculada com três meios empilhados e um raio de luz que passa do 1 para o 2 e emerge rente à superfície do 3'),
    subItems: [
      { letter: 'a', prompt: 'Sabendo que o índice de refração absoluto do meio 1 vale 1,5 e que a velocidade de propagação da luz no vácuo é c = 3 × 10⁸ m/s, determine a velocidade da luz no meio 1 e o índice de refração do meio 2.' },
      { letter: 'b', prompt: 'Observando o comportamento do raio de luz que, a partir do meio 2, dirige-se ao meio 3, responda se o meio 3 é mais refringente ou menos refringente que o meio 2 e, em seguida, determine o valor do índice de refração relativo do meio 3 em relação ao meio 2, n₃/n₂.' },
    ],
    modelAnswer: [
      'Item a: v₁ = c/n₁ = 3 × 10⁸/1,5 = 2 × 10⁸ m/s. As hipotenusas na malha valem 5; com a normal vertical, sen θ₁ = 4/5 e sen θ₂ = 3/5. Snell: 1,5 × 0,8 = n₂ × 0,6, logo n₂ = 2,0.',
      'Item b: menos refringente: o raio se afasta da normal e emerge rente à superfície, a 90º, ou seja, incide com o ângulo limite. n₂·sen θ₂ = n₃·sen 90º, então n₃/n₂ = 3/5 = 0,6.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2021_q15', topicId: 'fis_eletromagnetismo', subject: 'Física',
    topic: 'Espira em circuito com chave: corrente e campo magnético',
    prompt: 'Os terminais A e B de uma espira circular estão conectados a um circuito elétrico capaz de fornecer dois valores distintos de corrente elétrica. Os resistores do circuito são ôhmicos, e o gerador, os fios de ligação, o amperímetro e a chave são ideais. A figura mostra a montagem desse circuito, com a chave aberta: um resistor de 60 Ω em paralelo com o ramo que tem um resistor de 30 Ω e a chave. O polo positivo do gerador está ligado aos resistores, que se ligam ao terminal B, à direita; o terminal A, à esquerda, liga-se ao amperímetro e ao polo negativo. Quando a chave é mantida aberta, o amperímetro indica a passagem de uma corrente elétrica de 6 A.',
    figures: fig(15, 'Espira circular de terminais A e B ligada a um gerador U, a um amperímetro e a resistores de 30 Ω, com chave, e de 60 Ω em paralelo'),
    subItems: [
      { letter: 'a', prompt: 'Determine a diferença de potencial U do gerador e, em seguida, a intensidade da corrente elétrica que passa pelo amperímetro quando a chave está fechada.' },
      { letter: 'b', prompt: 'A espira tem diâmetro de 4 × 10⁻² m e a permeabilidade magnética do meio que a envolve vale 1,2 × 10⁻⁶ T·m/A. Para a circunstância em que a chave está aberta, indique a direção e o sentido do vetor campo magnético no centro da espira AB e calcule a intensidade desse campo magnético no centro dessa espira.' },
    ],
    modelAnswer: [
      'Item a: com a chave aberta, só o resistor de 60 Ω conduz: U = 60 × 6 = 360 V. Com ela fechada, 30 Ω e 60 Ω em paralelo valem 20 Ω: i = 360/20 = 18 A.',
      'Item b: a corrente entra na espira por B e sai por A, percorrendo-a no sentido anti-horário. Pela regra da mão direita, o campo no centro é perpendicular ao plano da figura e sai dele, na direção de quem olha. Raio: 2 × 10⁻² m. B = µ·i/(2R) = 1,2 × 10⁻⁶ × 6/(4 × 10⁻²) = 1,8 × 10⁻⁴ T.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2021_q16', topicId: 'mat_aritmetica_proporcionalidade', subject: 'Matemática',
    topic: 'Capacete Elmo: média ponderada, porcentagem e custos',
    prompt: 'Aprovado pela Anvisa, capacete reduz internações em UTI por covid-19 em 60%. Criado no início de abril como alternativa de tratamento de pacientes com covid-19, um capacete especial pode diminuir as mortes em decorrência da doença no Brasil. De acordo com os testes clínicos, o Elmo, criado no Ceará, reduz em 60% a necessidade de internação na UTI de pacientes com covid-19. O projeto já foi aprovado pela Agência Nacional de Vigilância Sanitária (Anvisa), o que permite a comercialização e produção do Elmo em escala industrial. (Daniel Rocha. https://noticias.uol.com.br, 07.11.2020. Adaptado.) Estimativa de custos operacionais dos leitos de UTI adulto em consequência da covid-19: um estudo com 106 hospitais estimou os seguintes valores (perfil; quantidade de hospitais; custo médio de diária em uma UTI adulto). Filantrópico: 35; R$ 1.500,00. Organização social de saúde: 57; R$ 1.934,00. Público de administração direta: 6; R$ 3.442,00. Privado: 8; R$ 2.840,00. (www.drgbrasil.com.br, 13.05.2020. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Calcule a média ponderada do custo da diária em uma UTI adulto dos hospitais públicos de administração direta e dos hospitais privados, de acordo com dados da tabela.' },
      { letter: 'b', prompt: 'Um hospital filantrópico que atende apenas pacientes adultos pretende utilizar o Elmo no tratamento da covid-19 e, com isso, projeta reduzir seu número médio de internações devido à covid-19 em UTI adulta para 28 pacientes. Segundo dados desse hospital, pacientes internados com covid-19 que não vão para a UTI adulta se recuperam e têm alta hospitalar em 7 dias, em média, ao custo médio diário de R$ 900,00, enquanto que pacientes com covid-19 destinados à UTI adulta se recuperam e têm alta hospitalar, em média, em 18 dias. Determine qual é o número médio de internações devido à covid-19 nesse hospital e quanto o hospital economizará, em reais, com a adoção do Elmo para esse grupo de pacientes.' },
    ],
    modelAnswer: [
      'Item a: (6 × 3.442 + 8 × 2.840)/14 = (20.652 + 22.720)/14 = 43.372/14 = R$ 3.098,00.',
      'Item b: com 60% a menos, 28 pacientes são 40% do total: 28/0,40 = 70 internações em UTI. Deixam de ir à UTI 70 – 28 = 42 pacientes. Cada um custaria 18 × 1.500 = R$ 27.000 na UTI e custa 7 × 900 = R$ 6.300 fora dela: economia de R$ 20.700. Total: 42 × 20.700 = R$ 869.400,00.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2021_q17', topicId: 'mat_geometria_analitica', subject: 'Matemática',
    topic: 'Quadrados no plano cartesiano: áreas e circunferência',
    prompt: 'Em um plano cartesiano de origem A = (0, 0) foram desenhados os quadrados ABCD, DEFG e HIJD. Sabe-se que B = (0, 5), G = (8, 0), H pertence ao eixo das abscissas, J está na intersecção de BG com CD e λ é uma circunferência que passa por B, C e G, como mostra a figura.',
    figures: fig(17, 'Quadrados ABCD, DEFG e HIJD no plano cartesiano, triângulos CEF e JIB destacados e circunferência λ por B, C e G'),
    subItems: [
      { letter: 'a', prompt: 'Determine as áreas dos triângulos CEF e JIB, em unidades de área do plano cartesiano.' },
      { letter: 'b', prompt: 'Determine as coordenadas do centro de λ e seu raio.' },
    ],
    modelAnswer: [
      'Item a: C = (5, 5) e D = (5, 0); DEFG tem lado 8 – 5 = 3, com E = (5, 3) e F = (8, 3). CEF é retângulo em E: 2 × 3/2 = 3. A reta BG é y = 5 – 5x/8; em x = 5, J = (5, 15/8). HIJD tem lado 15/8: IJ = 15/8, e a altura de B em relação à reta IJ é 5 – 15/8 = 25/8. Área de JIB = (15/8 × 25/8)/2 = 375/128 ≈ 2,93.',
      'Item b: o centro está na mediatriz de BC, x = 5/2. Iguala-se a distância a B e a G: (5/2)² + (5 – y)² = (11/2)² + y². Então 31,25 – 10y = 30,25, e y = 0,1. Centro (5/2, 1/10). r² = 30,25 + 0,01 = 30,26: r = √30,26 ≈ 5,5.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...base, id: 'disc_unifesp_2021_q18', topicId: 'mat_trigonometria', subject: 'Matemática',
    topic: 'Polígonos regulares: distância entre lados opostos',
    prompt: 'A figura indica uma sequência de polígonos regulares com número n par de lados (n = 4, 6, 8, 10, 12, …), cada um medindo 2 cm. Cada polígono tem um lado sobre a reta r e o lado oposto sobre uma reta paralela a r. Estas retas paralelas a r estão indicadas por t₁, t₂, t₃, …. Tabela do item b, para α = 3,5º; 3,55º; 3,6º; 3,65º; 3,7º; 3,75º; 3,8º; 3,85º, nesta ordem. sen α: a, b, c, d, e, f, g, h. cos α: i, j, l, m, n, o, p, q. tg α: r, s, t, u, v, x, y, z.',
    figures: fig(18, 'Polígonos regulares de 4, 6, 8, 10 e 12 lados apoiados na reta r, com as retas paralelas t₁ a t₅ pelos lados opostos'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a distância entre as retas t₁ e t₂.' },
      { letter: 'b', prompt: 'Mantendo-se o padrão da sequência, calcule a distância entre as retas t₂₃ e t₂₄ em função de letras convenientemente selecionadas da tabela.' },
    ],
    modelAnswer: [
      'Item a: t₁ é do quadrado: distância 2 até r. t₂ é do hexágono: o dobro do apótema, 2 × 2√3/2 = 2√3. Distância: 2√3 – 2 = 2(√3 – 1) cm ≈ 1,46 cm.',
      'Item b: a reta tₖ é a do polígono de n = 2k + 2 lados: t₂₃ tem n = 48 e t₂₄ tem n = 50. O apótema é 1/tg(180º/n), e a distância até r é 2/tg(180º/n). 180º/48 = 3,75º, tangente x; 180º/50 = 3,6º, tangente t. Distância: 2/t – 2/x = 2(x – t)/(t·x) cm. (Com senos e cossenos: 2l/c – 2o/f.)',
    ],
    suggestedMinutes: 16,
  },
  {
    ...base, id: 'disc_unifesp_2021_q19', topicId: 'mat_log_exponenciais', subject: 'Matemática',
    topic: 'Lei de Kleiber: expoente fracionário',
    prompt: 'Um gato tem cerca de 100 vezes a massa de um rato, porém, sua taxa metabólica é, aproximadamente, 31 vezes a de um rato. Observações experimentais permitiram que, em 1932, Max Kleiber formulasse empiricamente uma lei relacionando a taxa metabólica basal B de um animal, em quilocalorias por dia (kcal por dia), e sua massa M, em quilogramas (kg). Tal lei é dada pela fórmula B = k·M^(3/4), sendo k uma constante real. Tabela de raízes (x; √x): 0,5; 0,7071 | 0,5625; 0,75 | 0,75; 0,8660 | 4,5; 2,1213 | 5; 2,2361 | 10; 3,1623 | 10,25; 3,2016 | 10,75; 3,2787 | 31,623; 5,6234.',
    subItems: [
      { letter: 'a', prompt: 'Determine o valor de k, sabendo que a lei de Kleiber se aplica a um animal de massa igual a 16 kg e taxa metabólica basal de 600 kcal por dia.' },
      { letter: 'b', prompt: 'Considere que a lei de Kleiber se aplique para um animal pequeno P e para um animal grande G, com a mesma constante real k. Sabendo que a massa de G, em kg, é 10⁶ vezes a massa de P, calcule a razão entre as taxas metabólicas basais de G e de P, ou seja, B_G/B_P, utilizando os dados da tabela no cálculo final.' },
    ],
    modelAnswer: [
      'Item a: 16^(3/4) = (2⁴)^(3/4) = 2³ = 8. 600 = 8k, logo k = 75.',
      'Item b: B_G/B_P = (M_G/M_P)^(3/4) = (10⁶)^(3/4) = 10^(4,5) = 10⁴·√10 = 10⁴ × 3,1623 = 31.623.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unifesp_2021_q20', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Sorteio de cartas: probabilidade com fatorial',
    prompt: 'Uma caixa possui n cartas, numeradas de 1 até n. Desta caixa são sorteadas, ao acaso, m cartas.',
    subItems: [
      { letter: 'a', prompt: 'Para n = 10 e m = 6, qual é a probabilidade de que entre as cartas sorteadas tenha saído uma com o número 1?' },
      { letter: 'b', prompt: 'Estabeleça uma fórmula que calcule a probabilidade de que, entre as m cartas sorteadas do total de n cartas, tenham saído k cartas pré-estabelecidas, com k variando de 1 até m. Apresente sua fórmula com notação de fatorial, simplificada ao máximo, e com o domínio de validade de n, m e k.' },
    ],
    modelAnswer: [
      'Item a: total de sorteios: C(10, 6) = 210. Com a carta 1, faltam 5 entre as outras 9: C(9, 5) = 126. P = 126/210 = 3/5 = 60%.',
      'Item b: fixadas as k cartas, escolhem-se as outras m – k entre as n – k restantes: P = C(n – k, m – k)/C(n, m). Como (m – k) + (n – m) = n – k, o fator (n – m)! se cancela: P = m!·(n – k)!/[n!·(m – k)!], com n, m e k naturais e 1 ≤ k ≤ m ≤ n. Conferência: n = 10, m = 6, k = 1 dá 6/10.',
    ],
    suggestedMinutes: 14,
  },
];

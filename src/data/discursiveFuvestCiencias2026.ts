// Fuvest 2026, 2ª fase, 2º dia: Biologia, Física e Química, as disciplinas das
// carreiras de saúde. O caderno traz seis questões de cada; cada carreira
// responde quatro. Aqui entram as onze que faltavam: B01, B02, B05, F01, F04,
// Q01 e Q05 já moravam em discursiveQuestions.ts, com ids antigos que guardam
// o progresso da estudante.
//
// Enunciado transcrito do caderno oficial; resposta-modelo escrita e calculada
// aqui, e comparada com as respostas esperadas que a banca publicou em 2026.
import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.fuvest.br/wp-content/uploads/fuvest2026-fase2-dia2-prova.pdf';
const fig = (nome: string, alt: string) => ({ url: mediaUrl(`/question-media/discursivas/fuvest-2026/${nome}.webp`), alt });
const base = { board: 'Fuvest', year: 2026, sourceUrl: SRC } as const;

const nota = (codigo: string, extra = '') =>
  `Questão ${codigo}. Transcrita do caderno oficial da Fuvest (2ª fase, 2º dia).${extra ? ` ${extra}` : ''} A resposta-modelo é do CRIVO, conferida com as respostas esperadas publicadas pela banca.`;

export const fuvestCiencias2026Discursive: DiscursiveQuestion[] = [
  {
    ...base,
    id: 'disc_fuvest_2026_b03',
    topicId: 'bio_ecologia',
    subject: 'Biologia',
    topic: 'Climograma, Caatinga e o ciclo do milho',
    prompt: 'A canção "A festa do milho", de Luiz Gonzaga, acompanha o ano do sertanejo: em março queima-se o roçado e planta-se no dia dezenove, com a terra já molhada; em abril faz-se a limpa; em maio o milho solta o pendão, para estar "prontinho para São João".\n\nNa música, é descrita uma tradição sertaneja de plantar o milho no dia de São José (19 de março) de forma que esteja pronto para ser colhido nas festas de São João (junho). A região onde se encontra Pesqueira é caracterizada por ter poucos dias de chuva por ano. O gráfico mostra o climograma de Pesqueira (PE), entre 1961-1990, época na qual a música foi escrita, em 1967.',
    figures: [fig('b03', 'Climograma de Pesqueira (PE), fonte INMET. Precipitação aproximada: janeiro 30 mm, fevereiro 78, março 127, abril 127, maio 90, junho 72, julho 73, agosto 23, setembro 14, outubro 17, novembro 18, dezembro 34. A temperatura fica entre 24 °C, de novembro a março, e cerca de 20 °C, em julho.')],
    subItems: [
      { letter: 'a', prompt: 'Compare as condições climáticas de Pesqueira com o ciclo do milho, descrito na letra da música, e determine se ambos se alinham.' },
      { letter: 'b', prompt: 'Cite duas adaptações que podem ser encontradas em plantas que vivam no bioma predominante encontrado em Pesqueira.' },
      { letter: 'c', prompt: 'Mudanças climáticas estão alterando os padrões globais de precipitação. Como estas mudanças podem afetar essa tradição agrícola?' },
    ],
    modelAnswer: [
      'Item a: sim, os dois se alinham. O plantio em 19 de março coincide com o pico das chuvas (cerca de 127 mm em março e em abril), que garante água para a germinação e o crescimento. Em maio, na floração, ainda chove perto de 90 mm, e a colheita, em junho, acontece antes da queda brusca de agosto. O milho completa o ciclo dentro da única estação chuvosa do ano.',
      'Item b: o bioma é a Caatinga. Duas entre: perda das folhas na seca (caducifolia), que reduz a transpiração; folhas pequenas ou transformadas em espinhos; caule que armazena água (suculento), como nos cactos; cutícula espessa e folhas coriáceas; raízes extensas ou que armazenam água; ciclo de vida curto, restrito à época das chuvas.',
      'Item c: a estação chuvosa pode se antecipar, atrasar, encurtar ou ficar mais irregular. Se a chuva não vier em março, a semente plantada no dia de São José não germina bem ou a planta passa sede na floração, e o milho não fica pronto para junho; o calendário tradicional teria de mudar. Se o total anual de chuva cair, a cultura sem irrigação pode se tornar inviável na região.',
    ],
    suggestedMinutes: 15,
    note: nota('B03', 'O trecho da canção foi resumido, sem perder as datas que a questão usa.'),
  },
  {
    ...base,
    id: 'disc_fuvest_2026_b04',
    topicId: 'bio_metabolismo_energetico',
    subject: 'Biologia',
    topic: 'Fotossíntese, respiração e pontos de compensação e saturação',
    prompt: 'As curvas Y e Z, no gráfico a seguir, representam, respectivamente, dois processos ligados à obtenção de energia pelas plantas clorofiladas.',
    figures: [fig('b04', 'Gráfico de taxa em função da luz. A curva Y parte da origem, sobe e se estabiliza num patamar. A reta Z é horizontal, com taxa constante desde a luz zero. A seta 1 aponta o cruzamento de Y com Z; a seta 2 aponta o início do patamar de Y.')],
    subItems: [
      { letter: 'a', prompt: 'Cite os processos correspondentes a Y e Z, respectivamente.' },
      { letter: 'b', prompt: 'Explique por que Z apresenta o padrão de uma reta.' },
      { letter: 'c', prompt: 'A que fenômenos correspondem os pontos indicados pelas setas 1 e 2? Explique o que ocorre em 2.' },
    ],
    modelAnswer: [
      'Item a: Y é a fotossíntese (é zero no escuro e cresce com a luz) e Z é a respiração celular.',
      'Item b: porque a respiração não depende da luz. A planta oxida matéria orgânica nas mitocôndrias o tempo todo, no claro e no escuro, e a taxa não muda com a intensidade luminosa; por isso o gráfico é uma reta horizontal.',
      'Item c: a seta 1 é o ponto de compensação fótico (luminoso), em que a fotossíntese iguala a respiração: o O₂ produzido é o O₂ consumido. A seta 2 é o ponto de saturação luminosa. A partir dele, a fotossíntese atinge a taxa máxima e não aumenta mesmo com mais luz, porque os fotossistemas já trabalham no limite e outro fator passa a limitar o processo, como a concentração de CO₂ ou a temperatura.',
    ],
    suggestedMinutes: 12,
    note: nota('B04'),
  },
  {
    ...base,
    id: 'disc_fuvest_2026_b06',
    topicId: 'bio_zoologia',
    subject: 'Biologia',
    topic: 'Crescimento dos artrópodes, muda e quitina',
    prompt: 'No gráfico a seguir, W e N representam o crescimento, ao longo do tempo, de dois grupos de animais, respectivamente.',
    figures: [fig('b06', 'Gráfico de tamanho em função do tempo. A curva W, tracejada, cresce de forma contínua e tende a um patamar. A curva N cresce em degraus: sobe, fica constante na fase i, sobe na fase ii, fica constante na fase iii e sobe na fase iv.')],
    subItems: [
      { letter: 'a', prompt: 'Que animais são representados pela curva W?' },
      { letter: 'b', prompt: 'Existe um hormônio presente nos animais representados pela curva N que é responsável por esse padrão de crescimento. Em que fase(s) tal hormônio atua com maior intensidade? (Considere as fases i, ii, iii, e iv).' },
      { letter: 'c', prompt: 'O grupo de animais representado pela curva N e o reino dos fungos compartilham uma característica estrutural. Cite a característica e explique onde ela ocorre em cada grupo.' },
    ],
    modelAnswer: [
      'Item a: os animais sem exoesqueleto rígido, que crescem de forma contínua, como os vertebrados, os moluscos e os anelídeos. A curva N, em degraus, é a dos artrópodes.',
      'Item b: nas fases i e iii. O hormônio é a ecdisona, que induz a muda (ecdise). Nos patamares, o exoesqueleto já endurecido impede o aumento de tamanho, e é aí que a ecdisona age, preparando a troca. Depois que o exoesqueleto antigo é abandonado, o animal se expande enquanto o novo ainda está mole: são os trechos ii e iv.',
      'Item c: a característica é a presença de quitina, um polissacarídeo nitrogenado de função estrutural. Nos artrópodes, ela forma o exoesqueleto; nos fungos, a parede celular.',
    ],
    suggestedMinutes: 12,
    note: nota('B06'),
  },
  {
    ...base,
    id: 'disc_fuvest_2026_f02',
    topicId: 'fis_eletrostatica',
    subject: 'Física',
    topic: 'Partícula alfa: perda de energia e campo elétrico uniforme',
    prompt: 'Um dos decaimentos radioativos mais relevantes é o decaimento alfa (α), em que um núcleo pesado, como Polônio 210 ou Urânio 235, decai emitindo uma partícula α, que é essencialmente um núcleo de Hélio formado por 2 prótons e 2 nêutrons. Como são partículas eletricamente carregadas, as partículas α podem ser aceleradas/desaceleradas por campos elétricos e/ou magnéticos. Por conta disso, embora sejam emitidas com energias da ordem de MeV, as partículas α perdem (transferem) grande parte dessa energia ao interagir com moléculas e átomos, seja no ar ou em tecidos biológicos.\n\nNos itens a seguir, considere uma partícula α que foi emitida com energia cinética inicial de 5,30 MeV. Nos itens (b) e (c), a partícula α está se movendo sob a ação de um campo elétrico uniforme na mesma direção e em sentido oposto à sua velocidade, conforme mostra a figura.\n\nNote e adote: carga do próton: q_P = +1,6 × 10⁻¹⁹ C; 1 eV = 1,6 × 10⁻¹⁹ J.',
    figures: [fig('f02', 'Partícula alfa com velocidade inicial v₀ apontando para a direita, num campo elétrico uniforme E cujas linhas, horizontais e paralelas, apontam para a esquerda.')],
    subItems: [
      { letter: 'a', prompt: 'Se a partícula α perde energia a uma taxa de 100 keV/µm ao penetrar um tecido biológico como a pele, ela conseguiria atravessar a epiderme, que tem espessura de 0,1 mm? Justifique a sua resposta.' },
      { letter: 'b', prompt: 'Se o campo elétrico tem módulo de 2 × 10⁵ V/m, determine a magnitude da força elétrica que atua sobre a partícula α.' },
      { letter: 'c', prompt: 'Qual a magnitude do campo elétrico necessária para que a partícula α perca 1% de sua energia cinética inicial após percorrer 10 cm sob a ação desse campo?' },
    ],
    modelAnswer: [
      'Item a: não. O alcance no tecido é 5 300 keV ÷ 100 keV/µm = 53 µm = 0,053 mm, menor que os 0,1 mm (100 µm) da epiderme. Visto de outro modo: para atravessá-la seriam necessários 100 µm × 100 keV/µm = 10 MeV, mais que os 5,30 MeV disponíveis.',
      'Item b: a carga da partícula é q = 2 × 1,6 × 10⁻¹⁹ = 3,2 × 10⁻¹⁹ C. F = q·E = 3,2 × 10⁻¹⁹ × 2 × 10⁵ = 6,4 × 10⁻¹⁴ N.',
      'Item c: a energia perdida é 1% de 5,30 MeV = 5,3 × 10⁴ eV, igual ao módulo do trabalho da força elétrica: q·E·d = 5,3 × 10⁴ eV. Como q = 2e, a conta pode ser feita direto em elétron-volt: 2·E·0,10 m = 5,3 × 10⁴ V, logo E = 2,65 × 10⁵ V/m.',
    ],
    suggestedMinutes: 18,
    note: nota('F02'),
  },
  {
    ...base,
    id: 'disc_fuvest_2026_f03',
    topicId: 'fis_termodinamica_gases',
    subject: 'Física',
    topic: 'Ciclo de Stirling e rendimento de coletor solar',
    prompt: 'Proposto por Robert Stirling em 1816, o motor de Stirling, aplicado em conjunto com coletores solares de disco parabólico, tem sido utilizado na geração de energia elétrica a partir da energia solar. Dessa forma, ele oferece não apenas uma solução eficiente e sustentável à demanda energética, mas também reduzindo perdas na transmissão e impactos ambientais em relação a grandes usinas convencionais. O funcionamento desse motor compreende quatro etapas: aquecimento isovolumétrico, expansão isotérmica, resfriamento isovolumétrico e compressão isotérmica de um gás (assumido como ideal), conforme a figura a seguir.\n\nConsiderando os processos termodinâmicos mostrados na figura (A-B, B-C, C-D, D-A), responda:',
    figures: [fig('f03', 'Diagrama de pressão por volume com ciclo ABCDA percorrido no sentido horário. De A para B a pressão sobe a volume constante; de B para C o gás se expande em curva decrescente; de C para D a pressão cai a volume constante; de D para A o gás é comprimido em curva abaixo da primeira.')],
    subItems: [
      { letter: 'a', prompt: 'Qual dos processos descreve a compressão isotérmica do ciclo de Stirling? Justifique a sua resposta.' },
      { letter: 'b', prompt: 'Em qual(is) dos processos, o sistema recebeu calor da fonte quente? Justifique a sua resposta.' },
      { letter: 'c', prompt: 'Coletores solares parabólicos apresentam taxa de conversão de energia solar em energia elétrica de, aproximadamente, 30%, com geração de potência elétrica em torno de 15 kW. Nessas condições, estime o valor da energia solar média (em joules) transferida ao coletor durante 1 hora.' },
    ],
    modelAnswer: [
      'Item a: o processo D-A. É o único em que o volume diminui, e ele ocorre sobre uma isoterma (p·V constante): a pressão aumenta na mesma proporção em que o volume cai, sem mudança de temperatura.',
      'Item b: em A-B e em B-C. Pela 1ª lei, Q = ΔU + τ. Em A-B o volume é constante (τ = 0) e a pressão sobe, logo a temperatura sobe: ΔU > 0 e Q > 0. Em B-C a temperatura é constante (ΔU = 0) e o gás se expande, τ > 0, logo Q = τ > 0. Em C-D e D-A o gás cede calor.',
      'Item c: P_solar = P_elétrica ÷ 0,30 = 15 kW ÷ 0,30 = 50 kW. Em 1 h: E = 5,0 × 10⁴ W × 3 600 s = 1,8 × 10⁸ J.',
    ],
    suggestedMinutes: 15,
    note: nota('F03'),
  },
  {
    ...base,
    id: 'disc_fuvest_2026_f05',
    topicId: 'fis_circuitos',
    subject: 'Física',
    topic: 'Circuito com fusível, resistor e lâmpada — leitura de curvas V × I',
    prompt: 'Resistores e fusíveis desempenham papéis fundamentais em circuitos eletrônicos. Enquanto os resistores controlam a passagem da corrente elétrica ou são utilizados para conversão de energia elétrica em térmica, os fusíveis cortam a corrente quando ela ultrapassa certo limite, evitando assim danos e acidentes.\n\nUm estudante montou o circuito eletrônico formado por um resistor, uma lâmpada e um fusível, com resistência R, L e R_F, respectivamente, e curvas características mostradas a seguir.\n\nNote e adote: considere que a lâmpada se comporta como elemento ôhmico para correntes de até 1,25 A.',
    figures: [fig('f05', 'À esquerda, circuito com bateria de 15 volts: a corrente I passa pelo fusível R_F, em série com a associação em paralelo do resistor R e da lâmpada L. À direita, gráfico de V (volts) por I (A), de 0 a 6 A: a reta de R passa por 10 V em 5 A e 12 V em 6 A; a reta de R_F passa por 5 V em 6 A; a curva de L passa por 5 V em 0,5 A e 10 V em 1 A, e fica mais inclinada depois.')],
    subItems: [
      { letter: 'a', prompt: 'Determine o valor da resistência elétrica (em Ω) do resistor R.' },
      { letter: 'b', prompt: 'Sabendo que o fusível suporta uma corrente máxima de I = 6 A para que não queime, calcule o valor da ddp mínima sobre os componentes associados em paralelo.' },
      { letter: 'c', prompt: 'Obtenha a resistência equivalente do circuito para uma corrente I = 6 A.' },
    ],
    modelAnswer: [
      'Item a: a curva de R é uma reta pela origem, então R = V/I = 10 V ÷ 5 A = 2 Ω.',
      'Item b: pelo gráfico, com I = 6 A a ddp no fusível é V_F = 5 V. Como o fusível está em série com a associação em paralelo e a bateria fornece 15 V, V_par = 15 − 5 = 10 V. É o valor mínimo: com corrente menor que 6 A, a queda no fusível é menor e sobra mais tensão para o paralelo.',
      'Item c: R_eq = V/I = 15 V ÷ 6 A = 2,5 Ω. Conferindo pelos componentes: com 10 V, a lâmpada conduz 1 A (10 Ω) e o resistor, 5 A (2 Ω), somando os 6 A; o paralelo vale 10/6 = 5/3 Ω e o fusível, 5/6 Ω; 5/3 + 5/6 = 2,5 Ω.',
    ],
    suggestedMinutes: 15,
    note: nota('F05'),
  },
  {
    ...base,
    id: 'disc_fuvest_2026_f06',
    topicId: 'fis_fisica_moderna',
    subject: 'Física',
    topic: 'Irradiância espectral, aquecimento da água e fótons',
    prompt: 'A Terra recebe energia do Sol principalmente na forma de luz visível, que abrange comprimentos de onda na faixa de 400 nm (cor violeta) até 800 nm (cor vermelha), os quais são percebidos como as cores do arco-íris.\n\nSabendo que, na região da luz visível, a irradiância espectral da luz do Sol, no nível do mar, é aproximadamente constante, com o valor de 1,2 W/(m²·nm), e que cerca de 5/6 dessa luz solar é absorvida pela água do mar, responda aos itens. No item (c), considere o caráter corpuscular da luz: cada fóton tem energia relacionada à constante de Planck (h), à velocidade da luz (c) e ao comprimento de onda da luz (λ), ou seja, E = hc/λ.\n\nNote e adote: irradiância espectral da luz é uma grandeza física definida pela potência da luz por área, dividida pelo comprimento de onda da luz (λ), ou seja, I_r = P/(A·λ). Considere que o produto da constante de Planck pela velocidade da luz (hc) é igual a 2 × 10⁻¹⁶ J·nm, a densidade da água do mar é 1000 kg/m³ e o calor específico da água do mar é 4 J/(g·°C). Assuma também que toda a energia absorvida pela água do mar é convertida em calor.',
    subItems: [
      { letter: 'a', prompt: 'Qual a cor da luz solar do espectro visível que terá maior potência por área no nível do mar? Justifique a sua resposta.' },
      { letter: 'b', prompt: 'Qual a variação de temperatura que a luz vermelha de 800 nm provoca quando incide durante 1 h na área de 1 m² em uma faixa de 20 cm de profundidade de água do mar?' },
      { letter: 'c', prompt: 'Quantos fótons da luz vermelha de 800 nm atingirão essa área de 1 m² da água do mar em 1 s?' },
    ],
    modelAnswer: [
      'Item a: a vermelha. Pela definição dada, P/A = I_r·λ. Como I_r é praticamente constante no visível, a potência por área cresce com λ e é máxima no maior comprimento de onda, 800 nm.',
      'Item b: a potência por área é 1,2 × 800 = 960 W/m². Em 1 h, sobre 1 m², a água absorve (5/6) × 960 × 3 600 = 2,88 × 10⁶ J. A massa aquecida é 1 000 kg/m³ × (1 × 1 × 0,20) m³ = 200 kg = 2 × 10⁵ g. De Q = m·c·ΔT: ΔT = 2,88 × 10⁶ ÷ (2 × 10⁵ × 4) = 3,6 °C.',
      'Item c: cada fóton tem E = 2 × 10⁻¹⁶ ÷ 800 = 2,5 × 10⁻¹⁹ J. Em 1 s chegam 960 J a 1 m². N = 960 ÷ 2,5 × 10⁻¹⁹ ≈ 3,8 × 10²¹ fótons. O fator 5/6 não entra aqui: a pergunta é quantos atingem a água, não quantos são absorvidos.',
    ],
    suggestedMinutes: 18,
    note: nota('F06'),
  },
  {
    ...base,
    id: 'disc_fuvest_2026_q02',
    topicId: 'qui_polaridade_geometria',
    subject: 'Química',
    topic: 'Extração do safranal: polaridade, acidez e teor em massa',
    prompt: 'O açafrão é uma especiaria com sabor, aroma e coloração muito marcantes. Nessa especiaria estão presentes moléculas como a picrocrocina, responsável pelo sabor, o safranal, responsável pelo aroma, e a crocetina, responsável pela coloração.\n\nO safranal pode ser obtido por extração a partir do açafrão. Para realizar esse procedimento, uma certa quantidade de açafrão seco é triturada e adicionada em um frasco e, sobre ela, é adicionada uma solução aquosa diluída de carbonato de sódio de pH levemente elevado. Em seguida, um volume de n-hexano é adicionado ao mesmo frasco que, após tampado, é agitado e deixado em repouso até que duas fases, uma aquosa e outra orgânica, se separem.\n\nNote e adote: massa molar do safranal = 150 g/mol.',
    figures: [fig('q02', 'Fórmulas estruturais. Picrocrocina: anel de seis carbonos com aldeído, ligado por um oxigênio a uma unidade de glicose com quatro grupos OH. Safranal: anel de seis carbonos com duas ligações duplas, três metilas e um grupo aldeído. Crocetina: cadeia longa com ligações duplas conjugadas e metilas, com um grupo ácido carboxílico em cada ponta.')],
    subItems: [
      { letter: 'a', prompt: 'Preencha a tabela da folha de respostas indicando qual das fases, aquosa ou orgânica, contém maior quantidade dos compostos responsáveis pelo aroma e sabor. Justifique sua resposta. (A tabela pede, para os compostos relativos ao aroma e para os relativos ao sabor, a fase com maior quantidade.)' },
      { letter: 'b', prompt: 'Caso o procedimento de extração descrito anteriormente seja realizado utilizando apenas água ao invés de solução aquosa de carbonato de sódio, qual das espécies descritas no enunciado terá sua eficiência de extração na fase aquosa mais prejudicada? Justifique sua resposta.' },
      { letter: 'c', prompt: 'Para determinar o teor de safranal no açafrão, foi realizada uma extração a partir de 500 mg de açafrão seco gerando 10 mL de uma solução contendo safranal em uma concentração de 7,0 × 10⁻⁴ mol/L. Considerando uma eficiência de 70% nesse procedimento, calcule o teor de safranal, em porcentagem de massa, no açafrão seco.' },
    ],
    modelAnswer: [
      'Item a: aroma (safranal), fase orgânica; sabor (picrocrocina), fase aquosa. O safranal é quase todo hidrocarbônico, com um único grupo aldeído, e por isso é pouco polar e se dissolve no n-hexano, apolar. A picrocrocina tem uma unidade de glicose com vários grupos OH, que fazem ligações de hidrogênio com a água.',
      'Item b: a crocetina. Ela tem dois grupos ácido carboxílico. No meio básico do carbonato, eles perdem H⁺ e viram carboxilatos (–COO⁻), e a molécula, agora iônica, passa para a fase aquosa. Em água pura os grupos ficam praticamente todos na forma –COOH e a longa cadeia apolar predomina, o que derruba a solubilidade na fase aquosa.',
      'Item c: obtido: 7,0 × 10⁻⁴ mol/L × 0,010 L = 7,0 × 10⁻⁶ mol. Como o rendimento é 70%, havia 7,0 × 10⁻⁶ ÷ 0,70 = 1,0 × 10⁻⁵ mol. Massa: 1,0 × 10⁻⁵ × 150 = 1,5 × 10⁻³ g = 1,5 mg. Teor: 1,5 mg ÷ 500 mg × 100 = 0,3%.',
    ],
    suggestedMinutes: 18,
    note: nota('Q02'),
  },
  {
    ...base,
    id: 'disc_fuvest_2026_q03',
    topicId: 'qui_equilibrio',
    subject: 'Química',
    topic: 'Hipoclorito, deslocamento de equilíbrio e estrutura do NCl₃',
    prompt: 'Produtos que contêm íons hipoclorito (ClO⁻) e ácido hipocloroso (HClO) podem ser utilizados para desinfetar ambientes. Para o tratamento de piscinas também pode ser utilizado o dicloroisocianurato de sódio (estrutura representada na figura, com a equação da folha de respostas), um sal que, ao ser solubilizado em água, produz ácido hipocloroso e um outro produto.\n\nÁgua sanitária é uma solução diluída de íons hipoclorito, gerada a partir da reação de gás cloro com íons hidróxido, formando também íons cloreto e água. Apesar de o gás cloro ser tóxico, usar a água sanitária para limpeza é seguro, porém deve-se tomar cuidado para não a misturar com outros agentes de limpeza, como desinfetantes a base de amoníaco ou vinagre. A mistura com desinfetantes a base de amônia pode gerar cloroaminas tóxicas solúveis em água, como NCl₃.\n\nNote e adote: distribuição eletrônica para N: 1s² 2s² 2p³; Cl: 1s² 2s² 2p⁶ 3s² 3p⁵.',
    figures: [fig('q03', 'Equação incompleta: dicloroisocianurato de sódio + 2 H₂O → [quadro em branco] + 2 HClO. O dicloroisocianurato é um anel de seis átomos que alterna três carbonos e três nitrogênios; dois nitrogênios têm Cl ligado, dois carbonos têm C=O, e o terceiro carbono tem O⁻ (com Na⁺) e ligação dupla com o nitrogênio sem cloro.')],
    subItems: [
      { letter: 'a', prompt: 'Escreva a estrutura do outro produto formado nessa reação no quadro da folha de respostas.' },
      { letter: 'b', prompt: 'Escreva o equilíbrio de formação do íon hipoclorito a partir do gás cloro em meio básico e explique, a partir desse equilíbrio, por que a adição de vinagre à água sanitária pode ser nociva à saúde.' },
      { letter: 'c', prompt: 'Desenhe a estrutura de Lewis da molécula de NCl₃ e justifique sua solubilidade em água com base na sua geometria.' },
    ],
    modelAnswer: [
      'Item a: o mesmo anel, com os dois átomos de Cl trocados por H: os dois grupos N–Cl viram N–H, e o resto (os dois C=O e o C–O⁻ Na⁺ com a ligação C=N) fica igual. A conta fecha: cada N–Cl reage com uma H₂O e dá N–H + HClO, daí os 2 HClO da equação. O produto é o isocianurato de sódio (cianurato monossódico).',
      'Item b: Cl₂ + 2 OH⁻ ⇌ ClO⁻ + Cl⁻ + H₂O. O vinagre contém ácido acético, cujo H⁺ consome OH⁻. Com menos OH⁻, o equilíbrio se desloca para a esquerda e forma Cl₂, gás tóxico que irrita e lesa as vias respiratórias.',
      'Item c: N no centro, com três ligações simples N–Cl e um par de elétrons não ligante; cada Cl com três pares não ligantes, todos com octeto completo (26 elétrons de valência). São quatro pares em torno do N, um deles livre: a geometria é piramidal (pirâmide trigonal). Nessa forma os dipolos das ligações e o do par livre não se anulam; a molécula é polar e interage com a água, também polar.',
    ],
    suggestedMinutes: 18,
    note: nota('Q03'),
  },
  {
    ...base,
    id: 'disc_fuvest_2026_q04',
    topicId: 'qui_termoquimica',
    subject: 'Química',
    topic: 'Consumo de O₂, calorias e fermentação láctica',
    prompt: 'Atletas podem acompanhar o andamento de atividades físicas por meio do monitoramento da quantidade de calorias gastas. A medida do número de calorias gastas é feita com base na quantidade de oxigênio consumido durante a atividade física. Além disso, considera-se que toda a energia é proveniente da combustão de moléculas de glicose, de acordo com a reação C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O. Em termos práticos, é dito que, para obter a quantidade de calorias gastas em kcal/min, o volume de oxigênio consumido em litros por minuto, em determinada temperatura e pressão, deve ser multiplicado por um valor Q.\n\nNote e adote: entalpia de combustão da glicose = −675 kcal/mol de glicose; entalpia de formação da glicose = −300 kcal/mol de glicose; entalpia de formação do ácido láctico = −160 kcal/mol de ácido láctico; volume molar do O₂ = 22,5 L/mol.',
    figures: [fig('q04', 'Gráfico do volume de O₂ consumido, em L/min, pelo tempo, em segundos. Começa perto de 0,4 L/min, sobe rapidamente entre 40 e 100 s e se estabiliza em cerca de 1,50 L/min até os 300 s.')],
    subItems: [
      { letter: 'a', prompt: 'O gráfico mostra o volume de oxigênio consumido por um atleta ao longo da atividade física. Considerando que o consumo máximo de oxigênio se mantém aproximadamente constante durante a atividade, calcule quantos mols de oxigênio esse atleta consome ao completar a corrida de rua "Volta da USP" em 50 min.' },
      { letter: 'b', prompt: 'Calcule a energia liberada na combustão da glicose em kcal por mol de O₂ e obtenha o valor de Q em kcal/L.' },
      { letter: 'c', prompt: 'Em treinos muito intensos, pode ocorrer produção de ácido láctico, cujo acúmulo leva a dores musculares. Sua produção ocorre a partir da glicose segundo a reação C₆H₁₂O₆ → 2 C₃H₆O₃. Com base nas entalpias de formação das espécies envolvidas, calcule a variação de entalpia da reação de produção de ácido láctico a partir da glicose, em kcal/mol, e quantas vezes mais glicose deve ser consumida para que essa reação gere a mesma quantidade de energia obtida na reação de combustão da glicose.' },
    ],
    modelAnswer: [
      'Item a: o patamar do gráfico é 1,5 L/min. Em 50 min: 1,5 × 50 = 75 L de O₂. n = 75 ÷ 22,5 ≈ 3,3 mol.',
      'Item b: 1 mol de glicose libera 675 kcal e consome 6 mol de O₂: 675 ÷ 6 = 112,5 kcal por mol de O₂. Como 1 mol ocupa 22,5 L, Q = 112,5 ÷ 22,5 = 5 kcal/L.',
      'Item c: ΔH = 2 × (−160) − (−300) = −320 + 300 = −20 kcal por mol de glicose. Razão: 675 ÷ 20 = 33,75. A via láctica precisa consumir cerca de 34 vezes mais glicose para liberar a mesma energia, porque o ácido láctico ainda guarda quase toda a energia química da molécula.',
    ],
    suggestedMinutes: 18,
    note: nota('Q04'),
  },
  {
    ...base,
    id: 'disc_fuvest_2026_q06',
    topicId: 'qui_polaridade_geometria',
    subject: 'Química',
    topic: 'Petróleo no mar: combustão incompleta e gelificante de manitol',
    prompt: 'O petróleo é uma mistura de hidrocarbonetos predominantemente apolares e seu derramamento no oceano traz grandes prejuízos do ponto de vista ambiental e econômico. Quando há derramamento, deve ser feita a contenção do material seguida pela limpeza, que pode ocorrer por meio da queima controlada, autorizada no Brasil em 2017. [A prova traz a foto de uma queima controlada no mar: chamas altas e uma coluna muito densa de fumaça preta.]\n\nOutra possibilidade para a limpeza do derramamento é a remediação química, como a realizada por gelificantes, que não poluem a atmosfera. Por exemplo, um derivado do manitol com cadeias carbônicas laterais (R) pode atuar como gelificante. Quando uma solução aquosa dessa espécie é adicionada a um meio não-aquoso, como o petróleo, ligações de hidrogênio entre as cadeias do gelificante são estabelecidas, promovendo a formação do gel, conforme a primeira figura. O gel formado pode interagir com o petróleo, resultando em um gel impregnado de óleo que pode ser facilmente separado e fisicamente removido do oceano. A segunda figura é a molécula de gelificante desenhada na folha de respostas.',
    figures: [
      fig('q06a', 'À esquerda, n moléculas do derivado do manitol: cadeia de seis carbonos com quatro grupos OH e, em cada ponta, um grupo éster ligado a R. À direita, a estrutura do gel: três dessas moléculas empilhadas, unidas por ligações de hidrogênio entre seus grupos OH e C=O.'),
      fig('q06b', 'Molécula de gelificante com cadeias laterais C₇H₁₅: no centro, a cadeia do manitol com quatro grupos OH; de cada lado, um grupo éster e uma cadeia carbônica de sete carbonos.'),
    ],
    subItems: [
      { letter: 'a', prompt: 'A figura (foto) mostra a queima controlada de um derramamento de petróleo. Explique o que pode ocorrer em uma combustão para gerar uma grande quantidade de fuligem como a exibida na foto.' },
      { letter: 'b', prompt: 'Dada a molécula de gelificante desenhada na folha de respostas, circule em sua estrutura quais partes interagem predominantemente com os compostos que constituem o petróleo. Quando se diminui a quantidade de carbonos da cadeia lateral da molécula desenhada, na folha de respostas, de C₇H₁₅ para C₃H₇, a eficiência de remoção de petróleo é maior, menor ou igual? Justifique sua resposta com base nas interações intermoleculares.' },
      { letter: 'c', prompt: 'Explique, com base em interações intermoleculares, por que a molécula de gelificante em água não está na forma gelatinosa, que é formada apenas quando o gelificante entra em contato com o óleo.' },
    ],
    modelAnswer: [
      'Item a: a combustão é incompleta. Falta O₂ para oxidar todo o carbono a CO₂ — na superfície da mancha o ar não chega na quantidade necessária —, e parte do carbono sobra como partículas sólidas, C(s), que são a fuligem. Também se forma CO.',
      'Item b: circulam-se as duas cadeias carbônicas das pontas (os grupos C₇H₁₅), apolares, que interagem com os hidrocarbonetos por forças de London (dipolo induzido). Com C₃H₇, a eficiência é menor: a cadeia mais curta tem menos elétrons e menor superfície de contato, as forças de London enfraquecem e o gel retém menos petróleo.',
      'Item c: em água, os grupos OH e C=O do gelificante fazem ligações de hidrogênio com as moléculas de água, que o cercam e o mantêm dissolvido. No óleo, apolar, não há com quem fazer essas ligações, e as moléculas de gelificante passam a fazê-las entre si, formando a rede tridimensional que é o gel.',
    ],
    suggestedMinutes: 18,
    note: nota('Q06', 'A foto da queima não foi reproduzida; o colchete a descreve.'),
  },
];

// As 18 questões de Ciências do caderno, na ordem da prova.
export const FUVEST_2026_CIENCIAS_IDS = [
  'disc_fuvest_bio_2026_oceanos', 'disc_fuvest_bio_2026_hidrocarbonetos', 'disc_fuvest_2026_b03',
  'disc_fuvest_2026_b04', 'disc_fuvest_bio_2026_parkinson', 'disc_fuvest_2026_b06',
  'disc_fuvest_fis_2026_pipoca', 'disc_fuvest_2026_f02', 'disc_fuvest_2026_f03',
  'disc_fuvest_fis_2026_homem_aranha', 'disc_fuvest_2026_f05', 'disc_fuvest_2026_f06',
  'disc_fuvest_qui_2026_oxido_calcio', 'disc_fuvest_2026_q02', 'disc_fuvest_2026_q03',
  'disc_fuvest_2026_q04', 'disc_fuvest_qui_2026_aluminio_combustivel', 'disc_fuvest_2026_q06',
] as const;

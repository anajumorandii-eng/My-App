// Unifesp 2025, 2º dia (UFSP2401): as 18 discursivas do caderno oficial que
// faltavam. As questões 4 (intestino) e 10 (trilinoleína) ficam em
// discursiveQuestions.ts com os ids antigos, agora com o texto do caderno no
// lugar da reconstrução. Respostas-modelo escritas e calculadas do zero.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unifesp/2025/2dia/unifesp2025_2dia_prova.pdf';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unifesp-2025/q${String(n).padStart(2, '0')}.webp`), alt }];
const base = { board: 'Unifesp', year: 2025, sourceUrl: SRC } as const;

export const unifesp2025Discursive: DiscursiveQuestion[] = [
  {
    ...base, id: 'disc_unifesp_2025_q01', topicId: 'bio_zoologia', subject: 'Biologia',
    topic: 'Bromélia epífita e excreção do embrião de anfíbio',
    prompt: 'As bromélias Vriesea gigantea acumulam água entre suas folhas, por isso são chamadas de epífitas com tanque. Até onde se tem notícia, as plantas desse tipo são as únicas que, de preferência, extraem nitrogênio diretamente da ureia, abundante na urina das pererecas que usam a água empoçada entre as folhas para se abrigar e depositar seus ovos. (https://revistapesquisa.fapesp.br, 2009. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Por que a V. gigantea é classificada como uma epífita? Cite um composto orgânico nitrogenado que a V. gigantea poderá sintetizar a partir da ureia absorvida.' },
      { letter: 'b', prompt: 'Compare as formas como o embrião de uma perereca e o embrião em um ovo amniótico realizam a excreção.' },
    ],
    modelAnswer: [
      'Item a: porque vive apoiada sobre outra planta, usada só como suporte, sem retirar dela água nem nutrientes (não é parasita). Com o nitrogênio da ureia, pode sintetizar aminoácidos e proteínas (também valem ácidos nucleicos, ATP ou clorofila).',
      'Item b: o embrião da perereca se desenvolve na água e elimina a excreta, sobretudo amônia, por difusão direta para o meio, que a dilui; não há alantoide. No ovo amniótico, em ambiente terrestre, o embrião não pode liberar amônia, que é tóxica e exige muita água: em aves e na maioria dos répteis, produz ácido úrico, pouco solúvel e pouco tóxico, armazenado no alantoide até a eclosão.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2025_q02', topicId: 'bio_estrutura_fisio_celular', subject: 'Biologia',
    topic: 'Hipercolesterolemia familiar: receptor de LDL e membrana',
    prompt: 'A hipercolesterolemia familiar é uma doença genética que, quando em homozigose, impede a síntese do receptor de LDL, que normalmente é encontrado ancorado à superfície externa da membrana plasmática das células. Dessa forma, o LDL não é internalizado pelas células da pessoa doente. A figura 1 mostra o funcionamento dos receptores de LDL nas células de uma pessoa que não apresenta essa doença. A figura 2 mostra os efeitos da ausência dos receptores: o LDL se acumula no sangue. (Dormagen Joachim Becker et al. Biosphäre, 2020. Adaptado.)',
    figures: fig(2, 'Figura 1: LDL do sangue se liga a receptores e é internalizado pelas células. Figura 2: sem receptores, o LDL se acumula no vaso'),
    subItems: [
      { letter: 'a', prompt: 'Que substância orgânica compõe os receptores de LDL? Por que o LDL não é considerado uma molécula de colesterol?' },
      { letter: 'b', prompt: 'Por que o colesterol é essencial para as membranas plasmáticas dos animais? Por que a incidência de infarto do miocárdio em pessoas com hipercolesterolemia familiar é mais elevada?' },
    ],
    modelAnswer: [
      'Item a: proteína (glicoproteína de membrana). O LDL não é uma molécula de colesterol: é uma lipoproteína, uma partícula formada por proteína, fosfolipídios, triglicerídeos e colesterol, que transporta o colesterol no plasma.',
      'Item b: o colesterol se encaixa entre os fosfolipídios e regula a fluidez e a estabilidade da membrana. Sem receptores, o LDL permanece no sangue em alta concentração e se deposita na parede das artérias, formando placas de ateroma (aterosclerose). Quando isso obstrui as coronárias, o músculo cardíaco deixa de receber oxigênio e nutrientes, e suas células morrem: é o infarto.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2025_q03', topicId: 'bio_evolucao', subject: 'Biologia',
    topic: 'Percevejos-do-saboeiro: seleção direcional do bico',
    prompt: 'Os percevejos-do-saboeiro (Jadera haematoloma) são herbívoros que se alimentam com mais eficiência quando o comprimento do seu “bico” equivale à profundidade das sementes dentro do fruto. Pesquisadores mediram os bicos em populações que se alimentam de balãozinho nativo (Cardiospermum corindum), planta nativa do sul da Flórida, e em populações que se alimentam da árvore-da-chuva-dourada, espécie introduzida na Flórida central. Depois, compararam as medidas com as de espécimes de museus, coletados nas duas áreas antes da introdução da árvore. Nos gráficos, as setas indicam a média dos espécimes de museu, perto de 8,7 mm nas duas áreas; hoje, no sul da Flórida, a maioria dos bicos fica entre 8 e 11 mm, e, na Flórida central, entre 6 e 8 mm. (Jane B. Reece et al. Biologia de Campbell, 2022. Adaptado.)',
    figures: fig(3, 'Histogramas do comprimento do bico: sul da Flórida com valores maiores e Flórida central com valores menores que a média dos espécimes de museu'),
    subItems: [
      { letter: 'a', prompt: 'Qual fator de seleção alterou a frequência do comprimento médio dos “bicos” dos percevejos da Flórida central, em relação aos percevejos analisados nos museus? Qual estrutura floral se desenvolve em um fruto?' },
      { letter: 'b', prompt: 'Por que os gráficos sugerem que nessas populações atuais de percevejos do sul da Flórida e da Flórida central há ocorrência de evolução em relação ao comprimento dos “bicos” dos percevejos analisados nos museus? A comparação entre o comprimento médio dos “bicos” dos percevejos de museu e dos percevejos atualmente encontrados na Flórida central sugere que, na população desses percevejos atuais, houve que tipo de seleção: estabilizadora, direcional ou disruptiva?' },
    ],
    modelAnswer: [
      'Item a: a profundidade das sementes no fruto da planta introduzida, a árvore-da-chuva-dourada, que é menor que a da planta nativa e favoreceu os bicos curtos. O fruto se desenvolve a partir do ovário da flor.',
      'Item b: porque as médias atuais são diferentes da média dos espécimes de museu nas duas regiões: a frequência dos comprimentos de bico, característica herdável, mudou ao longo das gerações, e isso é evolução. Na Flórida central a seleção foi direcional: a distribuição se deslocou para um só extremo, o dos bicos mais curtos.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2025_q05', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Pelo de roedor: dominância incompleta e segregação independente',
    prompt: 'Em certa espécie de roedor, a cor do pelo é determinada por um gene autossômico em que os alelos A e a conferem ao pelo, respectivamente, a cor marrom e a cor amarela. A forma do pelo é determinada por outro gene autossômico com dominância incompleta, em que os alelos L e B, em homozigose, conferem, respectivamente, a forma lisa e a forma crespa ao pelo. Em heterozigose, esses alelos conferem a forma ondulada ao pelo. Esses genes para a cor e para a forma dos pelos segregam-se independentemente durante a meiose.',
    subItems: [
      { letter: 'a', prompt: 'Qual é o fenótipo de um roedor macho AaBB? Quantos gametas diferentes esse macho produz na meiose?' },
      { letter: 'b', prompt: 'Em um círculo que represente o núcleo de uma célula somática de um roedor dessa espécie, desenhe os cromossomos, durante o período G1 da interfase, com os genes para a cor e para a forma dos pelos de um roedor diíbrido. Do cruzamento entre dois roedores diíbridos, qual a probabilidade do nascimento de uma fêmea com pelos marrons e lisos?' },
    ],
    modelAnswer: [
      'Item a: pelos marrons e crespos. Produz 2 tipos de gametas quanto a esses genes: AB e aB.',
      'Item b: no desenho, quatro cromossomos simples (uma cromátide cada, porque em G1 o DNA ainda não foi duplicado), em dois pares de homólogos: um par com A em um cromossomo e a no outro; o outro par com L em um e B no outro. AaLB × AaLB: fêmea = 1/2; marrom (A_) = 3/4; liso (LL) = 1/4. Probabilidade = 1/2 × 3/4 × 1/4 = 3/32.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2025_q06', topicId: 'qui_gases', subject: 'Química',
    topic: 'Ar em La Paz: pressão parcial, densidade e volume',
    prompt: 'A pressão atmosférica varia com a altitude, o que limita a capacidade do ser humano de sobreviver em grandes altitudes, devido à rarefação do ar. São poucas as cidades de grande porte no mundo acima de 3.000 m de altitude, sendo La Paz, na Bolívia, uma delas. Propriedades: pressão atmosférica de 1,00 atm ao nível do mar e de 0,67 atm em La Paz; densidade do ar a 298 K de 1,2 g/L ao nível do mar; composição do ar na troposfera, em volume, de 78% N₂, 21% O₂ e 1% de outros gases; massa molar média do ar de 29 g/mol.',
    subItems: [
      { letter: 'a', prompt: 'Calcule a pressão parcial do oxigênio em La Paz e ao nível do mar.' },
      { letter: 'b', prompt: 'Sabendo que a constante universal dos gases ideais, R, é 0,082 atm·L·K⁻¹·mol⁻¹, calcule a densidade do ar atmosférico em La Paz, a 298 K. Considere dois motores idênticos, movidos a gasolina, funcionando por igual tempo, um ao nível do mar e outro em La Paz. Determine a relação entre os volumes de ar necessários para o funcionamento do motor em La Paz e ao nível do mar.' },
    ],
    modelAnswer: [
      'Item a: pressão parcial = fração em volume × pressão total. La Paz: 0,21 × 0,67 ≈ 0,14 atm. Nível do mar: 0,21 × 1,00 = 0,21 atm.',
      'Item b: d = P·M/(R·T) = (0,67 × 29)/(0,082 × 298) ≈ 0,80 g/L. Os motores precisam da mesma quantidade de O₂ e, portanto, da mesma quantidade (mol) de ar. À mesma temperatura, P·V é constante: V(La Paz)/V(mar) = 1,00/0,67 ≈ 1,5. Em La Paz é preciso cerca de 1,5 vez o volume de ar.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2025_q07', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Selenito de sódio: função, ligação e composição percentual',
    prompt: 'O elemento selênio (Se), um micronutriente com propriedades antioxidantes, está presente em vários alimentos, como a castanha-do-pará, o ovo e o arroz. Um adulto necessita ingerir aproximadamente 60 µg (1 µg = 10⁻⁶ g) de selênio por dia. Esse elemento também está presente em suplementos alimentares (polivitamínicos) sob a forma de selenito de sódio (Na₂SeO₃). Massas molares (g/mol): Na = 23; Se = 79; O = 16.',
    subItems: [
      { letter: 'a', prompt: 'Identifique a função inorgânica a que pertence o selenito de sódio e o tipo de ligação química presente na estrutura do ânion selenito.' },
      { letter: 'b', prompt: 'Escreva a composição percentual de selênio presente no selenito de sódio. Calcule a massa de selenito de sódio, em µg, necessária para fornecer a ingestão diária de 60 µg de selênio indicada para um adulto.' },
    ],
    modelAnswer: [
      'Item a: é um sal. Dentro do ânion SeO₃²⁻, selênio e oxigênio, ambos não metais, unem-se por ligações covalentes. (A ligação iônica existe entre o ânion e os íons Na⁺.)',
      'Item b: M(Na₂SeO₃) = 2·23 + 79 + 3·16 = 173 g/mol. %Se = 79/173 × 100 ≈ 45,7%. Massa: 60/0,457 ≈ 131 µg de selenito de sódio.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2025_q08', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Etilenoglicol anticongelante: solubilidade e crioscopia',
    prompt: 'Em países de clima frio, durante o inverno, é necessário adicionar anticongelante à água de refrigeração do motor de veículos. O anticongelante comumente usado é o composto etan-1,2-diol, conhecido como etilenoglicol (C₂H₆O₂). Dissolvido em água, provoca o abaixamento do ponto de congelamento, evitando que ela se congele dentro do sistema de arrefecimento. O abaixamento do ponto de congelamento de um solvente, Δt, depende da constante crioscópica do solvente, Kc, e da concentração de soluto expressa em mol de soluto por quilograma de solvente, a molalidade (m): Δt = Kc·m. A constante crioscópica da água é igual a 1,86 ºC·mol⁻¹·kg. Massas molares (g/mol): H = 1; C = 12; O = 16.',
    subItems: [
      { letter: 'a', prompt: 'Escreva a fórmula estrutural do etilenoglicol. Explique por que etilenoglicol é solúvel em água.' },
      { letter: 'b', prompt: 'Calcule a molalidade (m) de uma solução aquosa que contém 6,2 g de etilenoglicol dissolvidos em 28 g de água. Determine a temperatura de congelamento dessa solução aquosa, expressa na escala Celsius.' },
    ],
    modelAnswer: [
      'Item a: HO–CH₂–CH₂–OH. As duas hidroxilas tornam a molécula polar e capaz de formar ligações de hidrogênio com a água; a cadeia de carbono é curta, então a parte polar predomina.',
      'Item b: M = 62 g/mol; n = 6,2/62 = 0,10 mol. m = 0,10/0,028 ≈ 3,6 mol/kg. Δt = 1,86 × 3,57 ≈ 6,6 ºC. Como a água pura congela a 0 ºC, a solução congela a cerca de –6,6 ºC.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2025_q09', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Síntese do metanol: Kp, ΔH e deslocamento de equilíbrio',
    prompt: 'A produção de metanol envolve o seguinte equilíbrio químico: CO(g) + 2 H₂(g) ⇌ CH₃OH(g); ΔH = ?',
    subItems: [
      { letter: 'a', prompt: 'Escreva a expressão da constante Kp desse equilíbrio. Qual é o efeito de um aumento de pressão nesse equilíbrio?' },
      { letter: 'b', prompt: 'Sabendo que as entalpias-padrão de formação do CO(g), H₂(g) e CH₃OH(g) em kJ/mol são, respectivamente, –110,5, zero e –201,0, calcule o ΔH da reação no sentido da formação do metanol. Qual é o efeito de um aumento de temperatura sobre o rendimento em produto desse equilíbrio?' },
    ],
    modelAnswer: [
      'Item a: Kp = p(CH₃OH)/[p(CO)·p(H₂)²]. O aumento de pressão desloca o equilíbrio para o lado com menos mol de gás: são 3 mol nos reagentes e 1 mol no produto, então desloca para a direita e forma mais metanol.',
      'Item b: ΔH = –201,0 – (–110,5 + 2·0) = –90,5 kJ por mol de metanol. A formação é exotérmica; o aumento de temperatura favorece o sentido endotérmico, o inverso, e o rendimento em metanol diminui.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2025_q11', topicId: 'fis_dinamica_impulsiva', subject: 'Física',
    topic: 'Sinuca: colisão elástica oblíqua e tempos de percurso',
    prompt: 'Em uma partida de sinuca, a bola branca (B) é lançada com velocidade v_B = 3 m/s contra a bola azul (A), inicialmente em repouso (v_A = 0), no centro da mesa (figura 1). Após a colisão, as bolas movem-se perpendicularmente uma à outra, com velocidades constantes v′_A e v′_B = 1,8 m/s (figura 2), e a bola azul cai na caçapa C. Na figura 2, a caçapa C está a 0,72 m do centro da mesa; os pontos P e Q, em lados opostos, estão cada um a 1,44 m do centro, e a bola branca segue em direção a P. Admita que as massas das bolas são iguais, que nessa jogada o atrito é desprezível e que todas as colisões são perfeitamente elásticas. Calcule, em segundos, o tempo para que:',
    figures: fig(11, 'Mesa de sinuca antes e depois da colisão, com distâncias de 1,44 m do centro a P e a Q e de 0,72 m do centro à caçapa C'),
    subItems: [
      { letter: 'a', prompt: 'a bola branca atinja o ponto P, indicado na figura 2, após sua colisão com a bola azul. Em seguida, calcule o tempo para que a bola branca percorra a distância PQ, indicada na figura 2, após sua reflexão no ponto P.' },
      { letter: 'b', prompt: 'a bola azul caia na caçapa C, após ser atingida pela bola branca.' },
    ],
    modelAnswer: [
      'Item a: velocidade constante: t = 1,44/1,8 = 0,8 s até P. A reflexão em P é elástica, então o módulo da velocidade continua 1,8 m/s. PQ = 2,88 m: t = 2,88/1,8 = 1,6 s.',
      'Item b: colisão elástica entre massas iguais: a energia cinética se conserva, e v_B² = v′_A² + v′_B². Logo 9 = v′_A² + 3,24, v′_A = √5,76 = 2,4 m/s. Tempo até C: 0,72/2,4 = 0,3 s.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2025_q12', topicId: 'fis_termodinamica_gases', subject: 'Física',
    topic: 'Diagrama P × V: temperatura e energia interna',
    prompt: 'Uma amostra de gás ideal pode ser levada de um estado inicial A para um estado final C segundo a transformação ABC ou segundo a transformação ADC, indicadas no diagrama P × V. Os estados são: A (3,0 × 10⁻³ m³; 3,0 × 10⁵ N/m²), B (4,5 × 10⁻³ m³; 3,0 × 10⁵ N/m²), C (8,0 × 10⁻³ m³; 2,0 × 10⁵ N/m²) e D (4,5 × 10⁻³ m³; 2,0 × 10⁵ N/m²); BC é um segmento de reta. Sabe-se que a temperatura da amostra no estado A é T_A = 450 K, que a transformação AD é isotérmica e que, na transformação BC, o gás recebeu 1.250 J de calor de uma fonte externa. Calcule, para essa amostra de gás:',
    figures: fig(12, 'Diagrama P × V com os caminhos ABC e ADC'),
    subItems: [
      { letter: 'a', prompt: 'a temperatura, em kelvin, no estado C e a variação de energia interna, em joules, na transformação AD.' },
      { letter: 'b', prompt: 'a variação da energia interna, em joules, na transformação BC.' },
    ],
    modelAnswer: [
      'Item a: p_A·V_A/T_A = p_C·V_C/T_C: (3,0·3,0)/450 = (2,0·8,0)/T_C, logo T_C = 800 K. Na isoterma AD a temperatura não muda, e a energia interna do gás ideal só depende dela: ΔU = 0.',
      'Item b: o trabalho é a área sob BC, um trapézio: τ = (3,0 + 2,0) × 10⁵/2 × (8,0 – 4,5) × 10⁻³ = 875 J. Primeira lei: ΔU = Q – τ = 1.250 – 875 = 375 J.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2025_q13', topicId: 'fis_optica_instrumental', subject: 'Física',
    topic: 'Projeção de slide: lente convergente e aumento',
    prompt: 'A figura mostra o esquema de um equipamento com uma fonte de luz, uma lente convergente delgada e um anteparo. Movendo-se os suportes desses elementos, pode-se projetar uma imagem nítida de um slide na superfície do anteparo. O eixo de simetria da fonte de luz coincide com o eixo principal da lente, perpendicular ao plano do anteparo; a distância focal da lente é 40 cm, e ela obedece às condições de nitidez de Gauss. Considere que o slide tenha 5 cm de altura e que inicialmente ele esteja fixo a 120 cm de distância do centro óptico da lente, também fixa.',
    figures: fig(13, 'Fonte de luz com slide, lente e anteparo sobre um trilho, com 120 cm entre o slide e a lente'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a que distância da lente, em cm, deve ser colocado o anteparo, para que uma imagem nítida do slide seja projetada sobre ele. Em seguida, calcule a altura dessa imagem, em cm.' },
      { letter: 'b', prompt: 'Mantendo a lente fixa, calcule qual deve ser a distância entre o slide e o anteparo, em cm, para que uma imagem nítida e duas vezes maior do que o slide seja projetada sobre o anteparo.' },
    ],
    modelAnswer: [
      'Item a: 1/f = 1/p + 1/p′: 1/40 = 1/120 + 1/p′, logo 1/p′ = 2/120 e p′ = 60 cm. Aumento: A = –p′/p = –60/120 = –0,5. A imagem é invertida e tem 5 × 0,5 = 2,5 cm de altura.',
      'Item b: imagem projetada é real e invertida, então A = –2 e p′ = 2p. 1/40 = 1/p + 1/(2p) = 3/(2p), logo p = 60 cm e p′ = 120 cm. Distância entre slide e anteparo: 60 + 120 = 180 cm.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2025_q14', topicId: 'fis_ondas_fundamentos', subject: 'Física',
    topic: 'Laser na retina: comprimento de onda, energia e refração',
    prompt: 'Na medicina, os raios laser são utilizados em tratamentos oftalmológicos. Considere que, em um tratamento de descolamento de retina, pulsos de laser de potência 200 mW e duração de 1,5 ms cada um são absorvidos pela retina, selando as rupturas e unindo as partes descoladas. Enquanto se propaga pelo ar, esse laser tem frequência de 3,75 × 10¹⁴ Hz e velocidade de 3 × 10⁸ m/s. (www.sbfisica.org.br. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Calcule o comprimento de onda desse laser, no ar, em metros. Em seguida, calcule a energia, em joules, fornecida à retina a cada pulso de laser que incide sobre ela.' },
      { letter: 'b', prompt: 'Em seu trajeto no interior do olho, o laser propaga-se pelo humor vítreo, um fluido transparente que preenche grande parte do globo ocular e que apresenta índice de refração absoluto de 1,25. Calcule o comprimento de onda desse laser, em metros, enquanto ele se propaga pelo humor vítreo.' },
    ],
    modelAnswer: [
      'Item a: λ = v/f = 3 × 10⁸/(3,75 × 10¹⁴) = 8 × 10⁻⁷ m. Energia por pulso: E = P·Δt = 0,200 × 1,5 × 10⁻³ = 3 × 10⁻⁴ J.',
      'Item b: na refração a frequência não muda, e a velocidade cai para c/n. λ′ = λ/n = 8 × 10⁻⁷/1,25 = 6,4 × 10⁻⁷ m.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2025_q15', topicId: 'fis_eletromagnetismo', subject: 'Física',
    topic: 'Fio longo e circuito retangular: resistência e força magnética',
    prompt: 'A figura mostra um circuito elétrico retangular ABCDA, alimentado por um gerador ideal no lado DA, e um longo fio retilíneo, paralelo ao lado AB, sobre o qual estão assinalados dois pontos, E e F. O circuito e o fio estão contidos em um mesmo plano. AB = CD = EF = 30 cm; BC = 10 cm; o fio está a 2 cm de AB, do lado de fora do circuito. As correntes têm intensidades i₁ = 5 A, no fio, de E para F, e i₂ = 2 A, no circuito, de A para B e de C para D. Admita que o circuito é constituído por um fio homogêneo de espessura constante e que o trecho BC tem resistência elétrica constante R_BC = 5 × 10⁻³ Ω. Adotando μ = 4π × 10⁻⁷ T·m/A para a permeabilidade magnética, calcule:',
    figures: fig(15, 'Fio longo com corrente i₁ paralelo ao lado AB de um circuito retangular de 30 cm por 10 cm com corrente i₂, a 2 cm de distância'),
    subItems: [
      { letter: 'a', prompt: 'a diferença de potencial, em volts, entre os pontos B e C do circuito e a resistência elétrica equivalente, em ohms, do trecho formado pelos lados AB, BC e CD do circuito.' },
      { letter: 'b', prompt: 'a intensidade da resultante das forças magnéticas, em newtons, devido às interações entre o segmento EF do fio e os lados AB e CD do circuito.' },
    ],
    modelAnswer: [
      'Item a: U_BC = R·i₂ = 5 × 10⁻³ × 2 = 1 × 10⁻² V. No fio homogêneo, a resistência é proporcional ao comprimento: AB + BC + CD = 30 + 10 + 30 = 70 cm, 7 vezes BC. Os trechos estão em série: R = 7 × 5 × 10⁻³ = 3,5 × 10⁻² Ω.',
      'Item b: F = μ·i₁·i₂·L/(2π·d) = 2 × 10⁻⁷ × 5 × 2 × 0,30/d = 6 × 10⁻⁷/d. Com AB (d = 0,02 m): 3 × 10⁻⁵ N, de atração, porque as correntes têm o mesmo sentido. Com CD (d = 0,12 m): 5 × 10⁻⁶ N, de repulsão, porque têm sentidos opostos. As forças são opostas: F = 30 × 10⁻⁶ – 5 × 10⁻⁶ = 2,5 × 10⁻⁵ N, de atração.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...base, id: 'disc_unifesp_2025_q16', topicId: 'mat_equacoes', subject: 'Matemática',
    topic: 'Planos de streaming: inequações do 1º e do 2º grau',
    prompt: 'Uma plataforma de streaming oferece os seguintes planos de pagamento para os consumidores dos seus filmes: Plano I: o cliente paga inicialmente uma taxa de anuidade de R$ 286,00, e haverá pagamentos posteriores de R$ 9,00 por filme que assiste. Plano II: o cliente não paga taxa de anuidade, mas terá que pagar R$ 16,50 por filme que assistir. Considerando o período de um ano dos planos I e II,',
    subItems: [
      { letter: 'a', prompt: 'determine sob qual condição de uso o Plano I é mais vantajoso para o cliente que o Plano II.' },
      { letter: 'b', prompt: 'determine sob qual condição o gasto total com o Plano I excederia, em reais, o quadrado do número de filmes assistidos.' },
    ],
    modelAnswer: [
      'Item a: com n filmes no ano: 286 + 9n < 16,5n, logo 7,5n > 286 e n > 38,13… Como n é inteiro, o Plano I é mais vantajoso a partir de 39 filmes por ano.',
      'Item b: 286 + 9n > n², ou n² – 9n – 286 < 0. Δ = 81 + 1.144 = 1.225 = 35²; raízes –13 e 22. Entre as raízes, –13 < n < 22. Como n é natural, isso ocorre com menos de 22 filmes no ano (de 0 a 21).',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2025_q17', topicId: 'mat_geometria_espacial', subject: 'Matemática',
    topic: 'Lago em prisma reto: medidas da base e altura',
    prompt: 'Um lago artificial tem a forma de prisma reto, cuja base é o polígono UNIFESP, com UN = UP = 6 m, NI = PS = 2 m, IF = 1 m, e ângulos indicados na figura: retos em U, F e E; internos de 135º em N e em S; externos (medidos fora do polígono) de 135º em I e de 225º em P.',
    figures: fig(17, 'Polígono UNIFESP com lados UN e UP de 6 m, NI e PS de 2 m, IF de 1 m e os ângulos indicados'),
    subItems: [
      { letter: 'a', prompt: 'Calcule as medidas de SE e FE, ambas em metros.' },
      { letter: 'b', prompt: 'Calcule a altura aproximada do lago, em centímetros e com uma casa decimal depois da vírgula, sabendo que o volume do lago é igual a (7 + 2√2) m³.' },
    ],
    modelAnswer: [
      'Item a: NI e PS estão a 45º dos lados do retângulo que envolve o polígono, então cada um avança 2·cos 45º = √2 m na horizontal e √2 m na vertical. Largura: UN + √2 + IF = 7 + √2. Como PS ocupa √2 dela, SE = 7 m. Altura: UP + √2 = 6 + √2. Como NI ocupa √2 dela, FE = 6 m.',
      'Item b: área = retângulo menos os cantos. Retângulo: (7 + √2)(6 + √2) = 44 + 13√2. Canto junto a P e S: triângulo de catetos √2, área 1. Canto junto a N, I e F: triângulo de área 1 mais retângulo 1 × √2, total 1 + √2. Área da base = 44 + 13√2 – 2 – √2 = 42 + 12√2 = 6(7 + 2√2) m². Altura = (7 + 2√2)/[6(7 + 2√2)] = 1/6 m ≈ 16,7 cm.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...base, id: 'disc_unifesp_2025_q18', topicId: 'mat_aritmetica_proporcionalidade', subject: 'Matemática',
    topic: 'Gasto com bets: notação científica e porcentagem',
    prompt: 'Brasileiros sentem o impacto social e econômico do vício nas bets. O crescimento das casas de apostas online no Brasil compromete diretamente o consumo e a renda das famílias brasileiras. A facilidade de acesso e a promessa de ganhos rápidos atraem um número crescente de brasileiros, que, de acordo com um levantamento de determinada instituição financeira, já gastaram cerca de 68 bilhões de reais em jogos virtuais nos últimos 12 meses (365 dias). Na mesma pesquisa, estima-se que 0,22% do PIB dos últimos 12 meses foi destinado às apostas online, já descontados os ganhos dos apostadores. Esse avanço demonstra que, à medida que as bets disputam espaços com outras formas de consumo, a renda disponível para educação, saúde e lazer torna-se cada vez mais comprimida. (www.uff.br, 04.09.2024. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Determine o gasto médio diário aproximado dos brasileiros com jogos virtuais nos últimos 12 meses. Escreva sua resposta em notação científica, em reais.' },
      { letter: 'b', prompt: 'Admitindo 10,8 trilhões de reais como o valor do PIB brasileiro nos últimos 12 meses, calcule a diferença entre os 68 bilhões de reais, mencionados no texto, e a estimativa do valor do PIB destinado às apostas online, em reais. Escreva sua resposta em notação científica, em reais.' },
    ],
    modelAnswer: [
      'Item a: 68 bilhões = 6,8 × 10¹⁰. (6,8 × 10¹⁰)/365 ≈ 1,86 × 10⁸ reais por dia.',
      'Item b: 0,22% de 10,8 trilhões = 2,2 × 10⁻³ × 1,08 × 10¹³ = 2,376 × 10¹⁰ reais. Diferença: 6,8 × 10¹⁰ – 2,376 × 10¹⁰ = 4,424 × 10¹⁰ reais.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2025_q19', topicId: 'mat_combinatoria', subject: 'Matemática',
    topic: 'Aniversários na escola: princípio da casa dos pombos',
    prompt: 'Considere uma escola com 1.099 alunos matriculados e admita um ano de 366 dias para responder às perguntas a seguir.',
    subItems: [
      { letter: 'a', prompt: 'Uma pessoa afirma que há pelo menos um dia no ano com pelo menos 4 dos 1.099 alunos matriculados sendo aniversariantes. Explique, com argumentos lógicos, por que essa afirmação é correta ou por que é errada.' },
      { letter: 'b', prompt: 'Qual teria que ser o número mínimo de alunos matriculados nessa escola para que houvesse algum dia do ano com 6 ou mais aniversariantes? Justifique sua resposta com argumentos lógicos.' },
    ],
    modelAnswer: [
      'Item a: é correta. Se nenhum dia tivesse 4 ou mais aniversariantes, cada dia teria no máximo 3, e a escola teria no máximo 366 × 3 = 1.098 alunos. Como são 1.099, isso é impossível: algum dia tem pelo menos 4.',
      'Item b: 1.831 alunos. Com 366 × 5 = 1.830 alunos ainda é possível ter exatamente 5 aniversariantes em cada dia, sem nenhum dia com 6. Com mais um aluno, 1.831, qualquer que seja o seu aniversário, algum dia chega a 6: esse é o menor número que garante o fato.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2025_q20', topicId: 'mat_trigonometria', subject: 'Matemática',
    topic: 'Identidade trigonométrica e valor mínimo',
    prompt: 'Seja θ a medida de um ângulo tal que 0° < θ < 180° e seja f(θ) = 2/sen θ – cos²θ/sen θ. O gráfico mostra as curvas de sen θ e de g(θ) = 1/sen θ: no primeiro intervalo positivo, elas se tocam no ponto em que o seno é máximo.',
    figures: fig(20, 'Gráficos de sen θ e de 1/sen θ, que se tocam nos pontos em que o seno vale 1 ou –1'),
    subItems: [
      { letter: 'a', prompt: 'Prove que f(θ) é igual a sen θ + 1/sen θ.' },
      { letter: 'b', prompt: 'Determine o menor valor possível de f(θ), considerando o gráfico.' },
    ],
    modelAnswer: [
      'Item a: f(θ) = (2 – cos²θ)/sen θ. Como cos²θ = 1 – sen²θ, 2 – cos²θ = 1 + sen²θ. Então f(θ) = (1 + sen²θ)/sen θ = 1/sen θ + sen θ. A divisão é permitida porque sen θ > 0 para 0° < θ < 180°.',
      'Item b: o menor valor é 2, em θ = 90°, onde as curvas se tocam: sen 90° = 1 e 1/sen 90° = 1. Não há valor menor, porque sen θ + 1/sen θ – 2 = (1 – sen θ)²/sen θ ≥ 0, com igualdade só quando sen θ = 1.',
    ],
    suggestedMinutes: 12,
  },
];

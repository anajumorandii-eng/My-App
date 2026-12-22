// Unifesp 2026, 2º dia (UFSP2502): as 15 discursivas do caderno oficial que
// faltavam. As questões 1, 2, 4, 5 e 6 já estavam em discursiveQuestions.ts
// com ids próprios e ficam lá: trocar o id orfanaria as tentativas já
// registradas. Respostas-modelo escritas e calculadas do zero.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unifesp/2026/2dia/unifesp2026_2dia_prova.pdf';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unifesp-2026/q${String(n).padStart(2, '0')}.webp`), alt }];
const base = { board: 'Unifesp', year: 2026, sourceUrl: SRC } as const;

export const unifesp2026Discursive: DiscursiveQuestion[] = [
  {
    ...base, id: 'disc_unifesp_2026_q03', topicId: 'bio_fisio_vegetal', subject: 'Biologia',
    topic: 'Potencial hídrico: turgescência, ácido abscísico e fotossíntese',
    prompt: 'O potencial hídrico é uma medida da energia livre da água em um sistema. Indica a tendência da água de se mover de regiões com maior potencial hídrico para regiões com menor potencial hídrico. O gráfico mostra as alterações fisiológicas produzidas pela desidratação em relação ao potencial hídrico, em megapascal (MPa), em três grupos de plantas: bem regadas (de 0 a cerca de –0,8 MPa), em estresse hídrico suave (até –2 MPa) e de clima desértico (abaixo de –2 MPa). O acúmulo de ácido abscísico (ABA) e de solutos cresce com a desidratação; a taxa de fotossíntese e o fluxo de gases pelos estômatos caem até se anularem perto de –2 MPa; sínteses de proteínas e de parede e expansão celular cessam antes. (Antonio Torres García et al. Fisiologia Vegetal, volume I. Adaptado.)',
    figures: fig(3, 'Gráfico das mudanças fisiológicas da desidratação conforme o potencial hídrico, de 0 a –4 MPa'),
    subItems: [
      { letter: 'a', prompt: 'Em qual dos três grupos de plantas indicadas no gráfico as células apresentam maior turgescência? Por que, mesmo em potenciais hídricos menores que –2 MPa, a transpiração foliar nas plantas não cessa?' },
      { letter: 'b', prompt: 'Qual a ação do ABA sobre o fluxo de íons potássio nas células estomáticas? Por que a taxa fotossintética diminui sob efeito do ABA em plantas submetidas ao potencial hídrico entre –1 e –2 MPa?' },
    ],
    modelAnswer: [
      'Item a: nas plantas bem regadas, cujo potencial hídrico é o mais próximo de zero: as células têm mais água, e o vacúolo cheio pressiona a parede. Abaixo de –2 MPa os estômatos estão fechados, mas a transpiração continua pela cutícula (transpiração cuticular), que reduz a perda de água por evaporação sem ser totalmente impermeável.',
      'Item b: o ABA provoca a saída de íons K⁺ das células-guarda. Com menos soluto, elas perdem água por osmose, ficam flácidas e o ostíolo se fecha. Com os estômatos fechados, entra menos CO₂ na folha; falta substrato para a fixação do carbono no ciclo de Calvin, e a taxa de fotossíntese cai.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2026_q07', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Maçarico oxiacetilênico: Lewis, geometria e volume de oxigênio',
    prompt: 'Os equipamentos oxiacetilênicos são amplamente empregados em processos de solda e corte de metais. São constituídos por um cilindro de acetileno (C₂H₂), um cilindro de oxigênio (O₂), reguladores de pressão e um maçarico. A combustão do acetileno no maçarico ocorre de forma completa, formando os produtos gasosos dióxido de carbono (CO₂) e água (H₂O), e uma chama de alta temperatura, que possibilita a fusão de metais. Massas molares (g/mol): H = 1; C = 12.',
    subItems: [
      { letter: 'a', prompt: 'Escreva a fórmula eletrônica de Lewis para o acetileno e determine a geometria molecular do dióxido de carbono.' },
      { letter: 'b', prompt: 'Escreva a equação química balanceada da reação de combustão completa do acetileno. Sabendo que o volume molar de um gás nas CATP é igual a 25 L/mol, calcule o volume mínimo de oxigênio, em litros, medido nessas condições, necessário para a combustão completa de 1 kg de acetileno contido em um cilindro do equipamento.' },
    ],
    modelAnswer: [
      'Item a: H:C:::C:H, com um par de elétrons em cada ligação C–H e três pares entre os carbonos; não há pares isolados. O CO₂ (O=C=O) é linear: o carbono central faz duas ligações duplas e não tem par isolado.',
      'Item b: 2 C₂H₂(g) + 5 O₂(g) → 4 CO₂(g) + 2 H₂O(g). M(C₂H₂) = 26 g/mol, então n = 1.000/26 ≈ 38,5 mol. A proporção é 5 mol de O₂ para 2 mol de C₂H₂: n(O₂) = 38,5 × 2,5 ≈ 96,2 mol. V = 96,2 × 25 ≈ 2.404 L, isto é, cerca de 2,4 × 10³ L.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2026_q08', topicId: 'qui_eletroquimica', subject: 'Química',
    topic: 'Eletrólise de cromo: carga elétrica e carga do íon',
    prompt: 'A eletrólise de uma solução aquosa contendo íons Crˣ⁺ e íons SO₄²⁻ foi realizada em uma cuba eletrolítica, na qual circulou uma corrente elétrica contínua de 0,5 A por um período de 2 horas, resultando na obtenção de 0,65 g de cromo metálico. A figura mostra a bateria ligada ao ânodo e ao cátodo, mergulhados na solução. Massa molar do cromo: 52 g/mol.',
    figures: fig(8, 'Cuba eletrolítica com ânodo e cátodo ligados a uma bateria, em solução de íons cromo e sulfato'),
    subItems: [
      { letter: 'a', prompt: 'Escreva a equação genérica que representa a semirreação em que se formou cromo metálico a partir do íon Crˣ⁺. Em qual eletrodo da cuba eletrolítica ocorreu a deposição do cromo metálico?' },
      { letter: 'b', prompt: 'Calcule a quantidade de carga elétrica, em coulomb, que circulou pela cuba eletrolítica durante o processo de deposição dessa massa de cromo metálico. Sabendo que a constante de Faraday é igual a 96.500 C/mol de elétrons, determine o valor de x no íon Crˣ⁺.' },
    ],
    modelAnswer: [
      'Item a: Crˣ⁺(aq) + x e⁻ → Cr(s). É uma redução, então o cromo se deposita no cátodo (polo negativo na eletrólise).',
      'Item b: Q = i·t = 0,5 × (2 × 3.600) = 3.600 C. Elétrons: 3.600/96.500 ≈ 0,0373 mol. Cromo: 0,65/52 = 0,0125 mol. Como cada mol de Cr exige x mol de elétrons, x = 0,0373/0,0125 ≈ 2,98 ≈ 3. O íon é Cr³⁺.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2026_q09', topicId: 'qui_radioatividade', subject: 'Química',
    topic: 'Amerício-241: nêutrons, meia-vida e equação nuclear',
    prompt: 'O amerício-241 (²⁴¹Am) é um radionuclídeo artificial, utilizado em alguns tipos de detectores de fumaça ionizantes e em medidores de combustível (densitômetros) em tanques de alguns aviões. É um emissor de partículas alfa, e seu decaimento está mostrado no gráfico (teor de ²⁴¹Am, em %, pelo tempo, em anos). A obtenção do amerício-241 se dá a partir do bombardeio do plutônio-239 com nêutrons, conforme as equações nucleares incompletas: Equação 1: 2 ¹₀n + ²³⁹₉₄Pu → X. Equação 2: X → ²⁴¹₉₅Am + β⁻.',
    figures: fig(9, 'Curva de decaimento do amerício-241: teor em porcentagem por tempo em anos'),
    subItems: [
      { letter: 'a', prompt: 'Calcule o número de nêutrons do radionuclídeo amerício-241. Com base no gráfico, determine qual é, aproximadamente, a meia-vida desse nuclídeo.' },
      { letter: 'b', prompt: 'Escreva a equação nuclear balanceada em que o radionuclídeo X é convertido no amerício-241, representada pela equação 2. Identifique o radionuclídeo X.' },
    ],
    modelAnswer: [
      'Item a: nêutrons = A – Z = 241 – 95 = 146. A meia-vida é o tempo em que o teor cai de 100% para 50%; no gráfico, isso ocorre em cerca de 430 anos (a leitura fica um pouco depois de 400 anos).',
      'Item b: ²⁴¹₉₄X → ²⁴¹₉₅Am + ⁰₋₁β. Na equação 1, o plutônio-239 absorve 2 nêutrons: A = 239 + 2 = 241 e Z = 94. X é o plutônio-241 (²⁴¹₉₄Pu). A emissão β⁻ mantém o número de massa e aumenta o número atômico em 1.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2026_q10', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Acetilcisteína: funções orgânicas, pH e solução saturada',
    prompt: 'A acetilcisteína, um fármaco que possui ação mucolítica, é empregada no tratamento de determinadas doenças pulmonares. Características: fórmula estrutural HOOC–CH(NH–CO–CH₃)–CH₂–SH; massa molar 1,6 × 10² g/mol; solubilidade em água 1,8 × 10² g/L (a 20 ºC); pH de 1,5 a 2,5 (solução 100 g/L a 20 ºC).',
    figures: fig(10, 'Tabela com a fórmula estrutural da acetilcisteína, massa molar, solubilidade em água e faixa de pH'),
    subItems: [
      { letter: 'a', prompt: 'Além da função tiol, representada pelo agrupamento –SH, quais são as outras funções orgânicas presentes na estrutura da acetilcisteína?' },
      { letter: 'b', prompt: 'Considerando a faixa de pH indicada na tabela, determine quantas vezes varia a concentração de íons H⁺(aq) ao se ir do início ao final dessa faixa. Calcule a concentração, em mol/L, de uma solução aquosa saturada de acetilcisteína a 20 ºC.' },
    ],
    modelAnswer: [
      'Item a: ácido carboxílico (–COOH) e amida (–NH–CO–). O nitrogênio está ligado diretamente à carbonila, por isso é amida, e não amina.',
      'Item b: [H⁺] = 10^(–pH). De pH 1,5 para 2,5, passa de 10^(–1,5) para 10^(–2,5) mol/L: razão 10¹, ou seja, a concentração varia 10 vezes (diminui para um décimo). Solução saturada: C = (1,8 × 10² g/L)/(1,6 × 10² g/mol) ≈ 1,1 mol/L.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2026_q11', topicId: 'fis_estatica', subject: 'Física',
    topic: 'Densidade da água do mar com a pressão: profundidade e empuxo',
    prompt: 'O gráfico apresenta como varia a densidade da água do mar, em determinada região, em função da pressão hidrostática (pressão exercida exclusivamente pela água), considerando constantes a temperatura e a salinidade. A reta passa por 1.035 kg/m³ em 1,5 × 10⁷ N/m² e por 1.044 kg/m³ em 3,5 × 10⁷ N/m². Adote g = 10 m/s² e, considerando as informações do gráfico, calcule, aproximadamente:',
    figures: fig(11, 'Gráfico da pressão hidrostática, de 0 a 5 × 10⁷ N/m², em função da densidade da água do mar, de cerca de 1.028 a 1.051 kg/m³'),
    subItems: [
      { letter: 'a', prompt: 'a profundidade, em metros, em que a densidade da água do mar, na região citada, é 1.035 kg/m³.' },
      { letter: 'b', prompt: 'a intensidade do empuxo, em newtons, exercido pela água do mar sobre um submarino de volume 40 m³ submetido a uma pressão de 3,5 × 10⁷ N/m², exercida apenas pela água do mar nessa região.' },
    ],
    modelAnswer: [
      'Item a: no gráfico, d = 1.035 kg/m³ corresponde a p = 1,5 × 10⁷ N/m². De p = d·g·h: h = 1,5 × 10⁷/(1.035 × 10) ≈ 1.450 m. (A densidade varia menos de 1% da superfície até ali; usar o valor médio dá praticamente o mesmo resultado.)',
      'Item b: para p = 3,5 × 10⁷ N/m², o gráfico dá d ≈ 1.044 kg/m³. E = d·g·V = 1.044 × 10 × 40 ≈ 4,2 × 10⁵ N (417.600 N).',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2026_q12', topicId: 'fis_calorimetria', subject: 'Física',
    topic: 'Proveta que transborda: dilatação aparente e real',
    prompt: 'Uma proveta de vidro está completamente cheia de determinado líquido, ambos à temperatura de 15 ºC (figura 1), na qual a capacidade da proveta é de 500 cm³. Esse sistema é aquecido e, quando a temperatura atinge 75 ºC, a proveta permanece completamente cheia, porém 6 cm³ do líquido transbordam devido à dilatação térmica sofrida por ele e pela proveta (figura 2). Sabendo que o coeficiente de dilatação volumétrica do vidro é γᵥ = 27 × 10⁻⁶ ºC⁻¹, calcule:',
    figures: fig(12, 'Proveta cheia a 15 ºC e a mesma proveta a 75 ºC, com 6 cm³ de líquido transbordado'),
    subItems: [
      { letter: 'a', prompt: 'o coeficiente de dilatação volumétrica do vidro, em K⁻¹ e em ºF⁻¹.' },
      { letter: 'b', prompt: 'o coeficiente de dilatação volumétrica real do líquido, em ºC⁻¹.' },
    ],
    modelAnswer: [
      'Item a: a variação de 1 ºC equivale à de 1 K, então γᵥ = 27 × 10⁻⁶ K⁻¹. A variação de 1 ºC equivale a 1,8 ºF, então γᵥ = 27 × 10⁻⁶/1,8 = 15 × 10⁻⁶ ºF⁻¹.',
      'Item b: o que transborda é a dilatação aparente: 6 = 500·γ_ap·(75 – 15), logo γ_ap = 6/30.000 = 2,0 × 10⁻⁴ ºC⁻¹. O real soma a dilatação do recipiente: γ = γ_ap + γᵥ = 200 × 10⁻⁶ + 27 × 10⁻⁶ = 2,27 × 10⁻⁴ ºC⁻¹.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2026_q13', topicId: 'fis_optica_geometrica', subject: 'Física',
    topic: 'Espelhos planos e convexo: imagens e raio refletido',
    prompt: 'Para ilustrar o comportamento de espelhos planos e de espelhos esféricos, um professor apresentou duas situações. Situação 1: uma pequena lâmpada L apagada está em repouso a 30 cm de um espelho plano E₁ e a 40 cm de um espelho plano E₂, com E₁ e E₂ perpendiculares entre si. Situação 2: o espelho E₂ é substituído por um espelho esférico convexo E₃, de vértice V e foco principal F, com eixo principal paralelo a E₁. Um raio de luz R emitido pela lâmpada L acesa, que está sobre o eixo a 40 cm de V e a 30 cm de E₁, parte a 45º com o eixo, incide em E₁ e, após ser refletido, incide sobre E₃, sofre nova reflexão e emerge paralelamente a E₁.',
    figures: fig(13, 'Situação 1: lâmpada diante de dois espelhos planos perpendiculares. Situação 2: raio que reflete no espelho plano E₁ e no espelho convexo E₃'),
    subItems: [
      { letter: 'a', prompt: 'Faça um desenho mostrando as imagens da lâmpada L formadas pelos espelhos E₁ e E₂ na situação 1, devido à reflexão da luz unicamente em cada um desses espelhos. Em seguida, calcule a distância entre essas imagens, em cm.' },
      { letter: 'b', prompt: 'Calcule o módulo da distância focal (f), em cm, do espelho E₃, na situação 2.' },
    ],
    modelAnswer: [
      'Item a: no desenho, L₁ é simétrica a L em relação a E₁ (30 cm abaixo dele) e L₂ é simétrica a L em relação a E₂ (40 cm atrás dele). L, L₁ e L₂ formam um triângulo retângulo em L com catetos L–L₁ = 60 cm e L–L₂ = 80 cm. Distância L₁L₂ = √(60² + 80²) = 100 cm.',
      'Item b: o raio que reflete em E₃ paralelamente ao eixo principal é o que incide na direção do foco F. O raio desce 30 cm a 45º, avançando 30 cm na horizontal até E₁, e volta também a 45º; seu prolongamento sobe 30 cm e corta o eixo mais 30 cm adiante. Então F está a 30 + 30 = 60 cm de L. Como V está a 40 cm de L: 40 + f = 60, e f = 20 cm.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2026_q14', topicId: 'fis_ondas_fundamentos', subject: 'Física',
    topic: 'Barco nas ondas: frequência, velocidade e trabalho do peso',
    prompt: 'A figura mostra um barco de 500 kg no mar, em uma região em que ondas transversais de amplitude constante se propagam com velocidade constante na direção x; a distância horizontal entre uma crista e o vale seguinte é de 150 m. O gráfico representa como varia, em função do tempo, a altura h desse barco em relação ao fundo plano e horizontal do mar: 14 m em t = 0, 10 m em 10 s, 14 m em 20 s, 10 m em 30 s e 14 m em 40 s.',
    figures: fig(14, 'Perfil da onda com 150 m entre crista e vale e gráfico da altura do barco, entre 10 m e 14 m, pelo tempo'),
    subItems: [
      { letter: 'a', prompt: 'Calcule, em Hz, a frequência das ondas do mar na região em que se encontra o barco e a velocidade de propagação dessas ondas, em m/s, nessa região.' },
      { letter: 'b', prompt: 'Adotando g = 10 m/s², calcule o trabalho, em joules, realizado pelo peso do barco quando ele se movimenta da posição de menor para a posição de maior altura h. Em seguida, calcule a amplitude, em metros, do movimento oscilatório desse barco.' },
    ],
    modelAnswer: [
      'Item a: o gráfico se repete a cada 20 s, então T = 20 s e f = 1/20 = 0,05 Hz. De uma crista ao vale seguinte há meio comprimento de onda: λ = 2 × 150 = 300 m. v = λ·f = 300 × 0,05 = 15 m/s.',
      'Item b: ao subir de 10 m para 14 m, Δh = 4 m, e o peso aponta contra o deslocamento: τ = –m·g·Δh = –500 × 10 × 4 = –20.000 J = –2 × 10⁴ J. A amplitude é metade da distância entre os extremos: A = (14 – 10)/2 = 2 m.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2026_q15', topicId: 'fis_circuitos', subject: 'Física',
    topic: 'Circuito com chave: amperímetro, potência e resistência equivalente',
    prompt: 'No circuito representado, o gerador, a chave interruptora C, o amperímetro, o voltímetro e os fios de ligação são ideais, e os quatro resistores são ôhmicos. R₂ = 80 Ω está ligado diretamente aos terminais do gerador. Em paralelo com ele há um ramo com R₁ = 40 Ω, que depois se divide em dois caminhos: um com Rₓ em série com a chave C e outro com o amperímetro em série com R₃ = 50 Ω. O voltímetro está ligado aos terminais de R₃.',
    figures: fig(15, 'Circuito com gerador, R₁ de 40 Ω, R₂ de 80 Ω, R₃ de 50 Ω, Rₓ em série com a chave C, amperímetro e voltímetro'),
    subItems: [
      { letter: 'a', prompt: 'Sabendo que, com a chave C aberta, a indicação do voltímetro é 15 V, calcule, nessa situação, a indicação do amperímetro, em ampères, e a potência dissipada pelo resistor R₁, em watts.' },
      { letter: 'b', prompt: 'Calcule a resistência elétrica do resistor Rₓ, em ohms, para que, quando a chave C estiver fechada, a resistência equivalente desse circuito seja 40 Ω.' },
    ],
    modelAnswer: [
      'Item a: o voltímetro mede a tensão em R₃: i = U/R₃ = 15/50 = 0,3 A, que é a indicação do amperímetro. Com C aberta não passa corrente por Rₓ, então R₁ está em série com R₃ e tem a mesma corrente: P = R₁·i² = 40 × 0,3² = 3,6 W.',
      'Item b: o circuito é R₂ em paralelo com o ramo [R₁ + (Rₓ // R₃)]. Para 80 // R = 40, o ramo precisa valer R = 80 Ω. Então Rₓ // R₃ = 80 – 40 = 40 Ω: 1/Rₓ = 1/40 – 1/50 = 1/200, e Rₓ = 200 Ω.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2026_q16', topicId: 'mat_combinatoria', subject: 'Matemática',
    topic: 'Prismas por quatro características: probabilidade e contagem',
    prompt: 'Uma caixa contém prismas regulares, todos distintos entre si em relação a quatro características: o material de que são feitos (plástico ou acrílico), sua altura (10 cm, 15 cm, 20 cm ou 25 cm), sua cor (amarela, azul, verde ou vermelha) e o polígono que forma sua base (triângulo, quadrado, pentágono, hexágono ou heptágono). As arestas das bases desses prismas têm a mesma medida, e a caixa contém prismas com todas as combinações possíveis das características indicadas.',
    subItems: [
      { letter: 'a', prompt: 'Ao se escolher aleatoriamente um desses prismas, qual a probabilidade de ele ser de plástico, mas não ser da cor azul?' },
      { letter: 'b', prompt: 'Dois prismas quaisquer são distintos em uma, duas, três ou quatro características. Por exemplo, o prisma triangular, de 10 cm de altura, vermelho, feito de plástico, tem três características distintas do prisma pentagonal, de 10 cm de altura, azul, feito de acrílico. Determine quantos prismas nessa caixa são distintos em exatamente duas características do prisma heptagonal, de 20 cm de altura, verde, feito de acrílico.' },
    ],
    modelAnswer: [
      'Item a: total de prismas: 2 × 4 × 4 × 5 = 160. De plástico e não azuis: 1 × 4 × 3 × 5 = 60. P = 60/160 = 3/8 (37,5%).',
      'Item b: opções diferentes das do prisma dado: 1 de material, 3 de altura, 3 de cor, 4 de base. Escolhem-se as duas características que mudam e as outras duas ficam iguais: material e altura, 1·3 = 3; material e cor, 1·3 = 3; material e base, 1·4 = 4; altura e cor, 3·3 = 9; altura e base, 3·4 = 12; cor e base, 3·4 = 12. Total: 3 + 3 + 4 + 9 + 12 + 12 = 43 prismas.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2026_q17', topicId: 'mat_sequencias_matrizes', subject: 'Matemática',
    topic: 'Pontos do time de basquete: média e progressão aritmética',
    prompt: 'Um time de basquetebol disputou 20 jogos em um torneio escolar. Nos 10 primeiros jogos disputados, os números de pontos que esse time marcou foram, respectivamente, 62, 75, 62, 89, 78, 51, 86, 63, 87 e 47.',
    subItems: [
      { letter: 'a', prompt: 'Seja M₄ a média dos números de pontos marcados por esse time nos 4 primeiros jogos. Sabendo que, nos 10 primeiros jogos, esse time venceu apenas aqueles em que marcou mais do que M₄ pontos, quantos jogos esse time venceu nessas 10 primeiras disputas?' },
      { letter: 'b', prompt: 'Nos 10 últimos jogos disputados por esse time, os respectivos números de pontos marcados por jogo formaram uma progressão aritmética de razão 6. Sabendo que o total de pontos marcados pelo time nos 10 primeiros jogos foi igual ao total de pontos marcados nos 10 últimos jogos, quantos pontos foram marcados no 16º jogo?' },
    ],
    modelAnswer: [
      'Item a: M₄ = (62 + 75 + 62 + 89)/4 = 288/4 = 72. Marcou mais de 72 pontos nos jogos de 75, 89, 78, 86 e 87: venceu 5 jogos.',
      'Item b: soma dos 10 primeiros: 62 + 75 + 62 + 89 + 78 + 51 + 86 + 63 + 87 + 47 = 700. Na PA de razão 6: S₁₀ = 10·a₁ + 45·6 = 700, logo a₁ = 43 (11º jogo). O 16º jogo é o 6º termo: a₆ = 43 + 5·6 = 73 pontos.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2026_q18', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Segmento que corta um quadrado: semelhança e áreas',
    prompt: 'No plano, o segmento PS intersecta os lados do quadrado ABCD nos pontos Q (no lado AD) e R (no lado BC), conforme a figura. P está no prolongamento de AB, com PA = x; S está no prolongamento de DC, com RS = y. PQ = 10 cm e QR = 12 cm. T é o ponto de BC tal que QT é perpendicular a BC. (Figura fora de escala.)',
    figures: fig(18, 'Quadrado ABCD cortado pelo segmento PS nos pontos Q e R, com o triângulo retângulo QRT destacado'),
    subItems: [
      { letter: 'a', prompt: 'Se a medida x do segmento PA for igual a 9 cm, qual será a área do quadrado ABCD?' },
      { letter: 'b', prompt: 'Se a medida y do segmento RS for igual a 14 cm, qual será a área do triângulo QRT?' },
    ],
    modelAnswer: [
      'Item a: QT é paralelo a PB, então os triângulos retângulos PQA e QRT têm os mesmos ângulos e são semelhantes: QT/PA = QR/PQ, isto é, QT/9 = 12/10, e QT = 10,8 cm. QT é igual ao lado do quadrado: área = 10,8² = 116,64 cm².',
      'Item b: seja θ a inclinação de PS. Os triângulos PQA, QRT e SRC são semelhantes, com hipotenusas 10, 12 e 14. O lado vertical é AQ + TR + RC = (10 + 12 + 14)·sen θ = 36·sen θ, e o lado horizontal é QT = 12·cos θ. Como são iguais, tg θ = 1/3. Chamando TR = k, QT = 3k: k² + 9k² = 144, k² = 14,4. Área = (3k·k)/2 = 1,5 × 14,4 = 21,6 cm².',
    ],
    suggestedMinutes: 16,
  },
  {
    ...base, id: 'disc_unifesp_2026_q19', topicId: 'mat_funcoes', subject: 'Matemática',
    topic: 'Função definida por partes: imagem e valor',
    prompt: 'Sejam a, b, c e p constantes reais. A lei de formação de uma função f: ℝ → ℝ é: f(x) = –x + 2, se x < p; f(x) = x – 6, se p ≤ x < 9; f(x) = ax² + bx + c, se x ≥ 9. No gráfico, contínuo, o ponto mais baixo é o de abscissa p, abaixo do eixo x; em x = 9 há um pico, e a parábola, com concavidade para cima, tem vértice sobre o eixo x em x = 12.',
    figures: fig(19, 'Lei de formação de f por três partes e gráfico: reta decrescente até p, crescente até 9 e parábola com vértice em (12, 0)'),
    subItems: [
      { letter: 'a', prompt: 'Sabendo que os gráficos das funções g(x) = –x + 2 e h(x) = x – 6 se intersectam no ponto de abscissa p, determine a imagem de f.' },
      { letter: 'b', prompt: 'Sabendo que f(9) = 3, determine f(21).' },
    ],
    modelAnswer: [
      'Item a: –p + 2 = p – 6, logo p = 4 e f(4) = 4 – 6 = –2, o menor valor de f. À esquerda, a reta decrescente assume todos os valores acima de –2, sem limite superior; os outros trechos ficam acima de –2. Imagem: Im(f) = [–2, +∞[.',
      'Item b: a parábola tem vértice em (12, 0), então f(x) = a(x – 12)² para x ≥ 9. De f(9) = 3: 9a = 3, a = 1/3. f(21) = (1/3)·(21 – 12)² = 81/3 = 27.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2026_q20', topicId: 'mat_trigonometria', subject: 'Matemática',
    topic: 'Quadrados na diagonal: tangente e perímetro',
    prompt: 'Um quadrado ABCD foi dividido em dois retângulos, em um quadrado Q₁ (no vértice C) e em um quadrado Q₂ (no vértice A), tal que a diagonal AC do quadrado passe pelo vértice em comum de Q₁ e Q₂, conforme a figura. O ângulo α tem vértice em D e é formado pelo lado DA e pela reta que passa por D e pelo vértice comum de Q₁ e Q₂. (Figura fora de escala.)',
    figures: fig(20, 'Quadrado ABCD com Q₂ no canto superior esquerdo, Q₁ no canto inferior direito e o ângulo α em D'),
    subItems: [
      { letter: 'a', prompt: 'Se a área do quadrado Q₂ for o dobro da área do quadrado Q₁, qual será o valor de tg α?' },
      { letter: 'b', prompt: 'Se a medida de α for igual a 60º e a área do quadrado Q₁ for 48 cm², qual será o perímetro do quadrado ABCD?' },
    ],
    modelAnswer: [
      'Item a: sejam q₁ e q₂ os lados de Q₁ e Q₂. O vértice comum está a q₂ do lado DA (na horizontal) e a q₁ do lado DC (na vertical). Como α é medido a partir de DA, tg α = q₂/q₁. De q₂² = 2q₁², q₂/q₁ = √2. Logo tg α = √2.',
      'Item b: q₁ = √48 = 4√3 cm. tg 60º = q₂/q₁ = √3, então q₂ = 4√3 · √3 = 12 cm. Lado do quadrado ABCD: q₁ + q₂ = 12 + 4√3. Perímetro = 4(12 + 4√3) = 48 + 16√3 cm (≈ 75,7 cm).',
    ],
    suggestedMinutes: 14,
  },
];

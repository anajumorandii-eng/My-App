// Unicamp 2019, 2ª fase. Neste ano a prova ainda era uma só para todos os
// cursos, com seis questões por matéria; por isso o id leva a matéria, e não o
// dia. A Comvest só mantém no ar as provas comentadas, que trazem os enunciados
// completos: é para elas que o link aponta. Respostas escritas para o CRIVO e
// conferidas item por item com o gabarito oficial, sem copiar o texto. Textos
// com direitos entram encurtados, com o corte indicado; a charge e as figuras
// que só aparecem já respondidas na prova comentada entram descritas.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const fig = (nome: string, alt: string) => ({ url: mediaUrl(`/question-media/discursivas/unicamp-2019/${nome}.webp`), alt });
const prova = (arquivo: string) => ({ board: 'Unicamp / Comvest', year: 2019, sourceUrl: `https://www.comvest.unicamp.br/wp-content/uploads/${arquivo}` }) as const;
const lp = prova('2019/08/Portugues2019F2_final.pdf');
const mat = prova('2019/08/Matematica2019F2_final.pdf');
const his = prova('2019/08/Hist%C3%B3ria2019F2_final.pdf');
const geo = prova('2019/08/Geografia2019F2_final.pdf');
const bio = prova('2019/08/Biologia2019F2_final.pdf');
const fis = prova('2019/08/F%C3%ADsica2019F2_final.pdf');
const qui = prova('2024/11/Quimica-_F2_Prova-Comentada_VU2019_REVISADA-LP1.pdf');

export const unicamp2019Discursive: DiscursiveQuestion[] = [
  // Língua Portuguesa e Literaturas
  {
    ...lp, id: 'disc_unicamp_2019_lp_q01', topicId: 'por_lit_modernismo', subject: 'Português',
    topic: 'Guimarães Rosa: Augusto Matraga e a parábola',
    prompt: '“Parábola: s.f. Narrativa alegórica que evoca, por comparação, valores de ordem superior, encerra lições de vida e pode conter preceitos morais ou religiosos.”\n(Caldas Aulete, Dicionário Aulete digital. Acessado em 12/07/2018.)',
    subItems: [
      { letter: 'a', prompt: 'Considera-se que a novela “A hora e vez de Augusto Matraga” tem semelhanças com o gênero parábola. Justifique essa afirmação com base em elementos da cena final da narrativa, relacionando-os com a definição apresentada.' },
      { letter: 'b', prompt: 'A identidade da personagem Augusto Matraga passa por um processo de transformação ao longo da narrativa. Tal processo é deflagrado por um evento que divide a vida do protagonista em duas fases. Indique o evento responsável por esse processo de transformação da personagem e explique de que maneira ele afetou a sua identidade.' },
    ],
    modelAnswer: [
      'Item a: no final, Matraga enfrenta Joãozinho Bem-Bem, chefe de jagunços de quem era amigo, para impedir a vingança contra uma família indefesa. Os dois morrem no duelo. Ele usa a valentia, que antes servia ao mal, para defender os fracos, e dá a própria vida por isso. A cena encerra uma lição moral e religiosa, a da redenção pelo sacrifício, como pede a definição de parábola.',
      'Item b: o evento é a surra que ele leva dos capangas, a mando do Major Consilva. Matraga é marcado a ferro, atira-se de um barranco e é dado como morto, mas um casal de pretos o acolhe e cuida dele. Antes, era um fazendeiro violento, que desrespeitava os pobres e as mulheres. Depois, passa a viver de trabalho, oração e penitência, à espera de sua “hora e vez”.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...lp, id: 'disc_unicamp_2019_lp_q02', topicId: 'por_lit_contemporanea', subject: 'Português',
    topic: 'Ana Cristina Cesar: “Atrás dos olhos das meninas sérias”',
    prompt: 'A questão parte do poema “Atrás dos olhos das meninas sérias”, do livro A teus pés, de Ana Cristina Cesar. É um texto de duas perguntas, reproduzido inteiro na prova oficial. Na primeira, a voz do poema pergunta se poderá “dizer-vos que elas ousam”. Na segunda, iniciada por “Ou”, pergunta se elas vão, por exigências (“injunções”) muito mais sérias, “lustrar pecados que jamais repousam”.',
    subItems: [
      { letter: 'a', prompt: 'Indique a quem se referem, no texto, a segunda pessoa do plural (“vos”) e a terceira pessoa do plural (“elas”).' },
      { letter: 'b', prompt: 'Por meio da partícula “Ou”, o poema estabelece uma alternativa entre duas situações: a ousadia e a ação de “lustrar pecados”. Explique de que maneira a primeira situação é diferente da segunda, levando em consideração o título do poema.' },
    ],
    modelAnswer: [
      'Item a: “vos” se refere aos leitores, com quem a voz do poema conversa. “Elas” retoma as “meninas sérias” do título.',
      'Item b: ousar é agir: as meninas transgridem o comportamento que se espera delas e realizam o que desejam. “Lustrar pecados” é ficar no pensamento: por obediência à norma, elas guardam e alimentam desejos que não realizam, mas que “jamais repousam”. O título sustenta as duas leituras, pois sugere que, atrás da aparência séria, existe um desejo que não se vê.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...lp, id: 'disc_unicamp_2019_lp_q03', topicId: 'por_lit_contemporanea', subject: 'Português',
    topic: 'Saramago: história, ficção e o “deleatur”',
    prompt: 'Os trechos abaixo são de um diálogo entre o revisor e o historiador, autor do livro que está sendo revisado.\n\nI. “(...) O meu livro recordo-lhe eu, é de história, Assim realmente o designariam segundo a classificação tradicional dos géneros, porém, (...) em minha discreta opinião, senhor doutor, tudo quanto não for vida, é literatura, A história também, A história sobretudo, sem querer ofender (...)”\n\nII. O autor observa que, para o revisor, a literatura já existia antes de ter nascido; o revisor concorda e cita o rei Salomão, que já dizia não haver nada de novo.\n\nIII. “(...) Então o senhor doutor acha que a história e a vida real, Acho, sim, Que a história foi vida, real, quero dizer, Não tenho a menor dúvida, Que seria de nós se não existisse o deleatur, suspirou o revisor.”\n\n(José Saramago, História do cerco de Lisboa. Rio de Janeiro: O Globo; São Paulo: Folha de São Paulo, 2003, p. 12-14. O trecho I foi encurtado e o II, resumido; os originais estão na prova oficial.)',
    subItems: [
      { letter: 'a', prompt: 'Nos excertos acima, revisor e autor discutem uma questão decisiva para a escrita do romance de José Saramago. Identifique essa questão, presente no diálogo entre as duas personagens, e explique sua importância para o conjunto da narrativa.' },
      { letter: 'b', prompt: 'No terceiro excerto, o revisor utiliza a palavra deleatur. O que significa essa expressão e por que ela é tão importante para o revisor?' },
    ],
    modelAnswer: [
      'Item a: a questão é a relação entre história e ficção. O historiador crê que a história é a vida real; o revisor responde que ela também é texto, portanto literatura. Isso sustenta o romance inteiro, que reescreve pela ficção um fato consagrado, a tomada de Lisboa aos mouros, e mostra que a versão oficial também é uma narrativa.',
      'Item b: deleatur é o sinal com que o revisor manda apagar algo do texto. É instrumento do ofício dele e simboliza o poder de alterar o que está escrito. Esse poder move o enredo: o revisor Raimundo Silva põe um “não” no livro do historiador, e os cruzados deixam de ajudar os portugueses. O “erro” abre outra versão do cerco e muda também a vida dele.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...lp, id: 'disc_unicamp_2019_lp_q04', topicId: 'por_texto', subject: 'Português',
    topic: 'Crônica, charge e poema: a flor que fura o asfalto',
    prompt: 'O texto a seguir, publicado junto com a charge descrita abaixo, foi escrito em homenagem a Marielle Franco, mulher negra, da favela, socióloga, vereadora do Rio de Janeiro. Defensora dos Direitos Humanos, Marielle foi morta a tiros no dia 14 de março de 2018, no Estácio, região central da cidade.\n\n“O luto por Marielle me conduz ao poema A flor e a náusea de Carlos Drummond, cada dia mais atual (...). Ele pergunta: ‘Posso, sem armas, revoltar-me?’. O inimigo está com a faca, o queijo, os fuzis e as balas na mão, o que aumenta nosso sentimento de impotência. Drummond me mostra a flor furando ‘o asfalto, o tédio, o nojo e o ódio’ (...). A poesia, território onde os assassinos não entram, tem esse poder milagroso de colocar ao nosso alcance a arma da razão com muita munição de esperança.”\n(Adaptado de José Ribamar Bessa Freire, “Uma toada para Marielle: a flor que fura o asfalto”. Disponível em http://www.taquiprati.com.br. Acessado em 03/09/2018. Texto encurtado.)\n\n[Descrição da charge, de Quinho] Quatro quadros. No primeiro, uma flor tem o rosto de Marielle. No segundo, uma bala atravessa a flor e a despedaça. No terceiro, um pequeno broto nasce do chão. No quarto, há um arbusto cheio de flores com o mesmo rosto.',
    subItems: [
      { letter: 'a', prompt: 'Segundo o dicionário Michaelis, “estar com a faca e o queijo na mão” significa “ter poder amplo e irrestrito”. Como isso aparece no trecho da crônica e na charge?' },
      { letter: 'b', prompt: 'Como a ideia de “munição de esperança” está expressa na charge e no poema citado?' },
    ],
    modelAnswer: [
      'Item a: na crônica, o autor amplia o ditado: o inimigo tem “a faca, o queijo, os fuzis e as balas na mão”. O poder sem limites passa a incluir a violência armada. Na charge, esse poder é a bala que despedaça a flor, isto é, que mata Marielle, sem que ela possa se defender.',
      'Item b: na charge, a flor morta rebrota e se multiplica: matar Marielle não acaba com suas ideias, que renascem em muitas pessoas. No poema, uma flor frágil consegue furar o asfalto, o tédio, o nojo e o ódio. Nos dois casos, a flor é a resistência que nasce de um ambiente hostil; ela é a “munição” de quem luta sem armas.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...lp, id: 'disc_unicamp_2019_lp_q05', topicId: 'por_texto', subject: 'Português',
    topic: 'Carlo Ginzburg: internet, livros e leitura lenta',
    prompt: '“Alguém já escreveu que a internet é um instrumento democrático. Tomada ao pé da letra, essa afirmação é falsa. Eu gostaria de corrigi-la, acrescentando: a internet é um instrumento potencialmente democrático. Para fazer uma pesquisa navegando na web, precisamos saber como dominar os instrumentos do conhecimento: em outras palavras, precisamos dispor de um privilégio cultural que é ligado ao privilégio social.\n\nAs escolas precisam da internet, mas a internet precisa de uma escola onde o ensino real acontece. (...) o livro é o instrumento que nos ensina a dominar a extraordinária velocidade da internet – para ser capaz de usá-la, você precisa aprender a ‘ler devagar’.\n\nNão consigo imaginar que alguém possa aprender sozinho, sem modelos, a prática profundamente artificial da leitura lenta. Daí a internet pressupor não apenas os livros, mas também aqueles que ensinam a ler livros — ou seja, professores em carne e osso.”\n(Adaptado de “Carlo Ginzburg: a internet é um instrumento potencialmente democrático”. Disponível em http://www.fronteiras.com. Acessado em 02/09/2018. Texto encurtado.)',
    subItems: [
      { letter: 'a', prompt: 'De que argumentos o autor se vale para refutar a afirmação de que a internet é um instrumento democrático?' },
      { letter: 'b', prompt: 'Explique por que a internet pressupõe “professores em carne e osso” e livros.' },
    ],
    modelAnswer: [
      'Item a: para o autor, ter a rede disponível não basta. Primeiro, é preciso dominar os instrumentos do conhecimento para pesquisar bem. Segundo, esse domínio é um privilégio cultural, que depende de um privilégio social. Como nem todos têm acesso a uma boa formação, a internet é democrática só em potencial, e não de fato.',
      'Item b: a internet é veloz e fragmentada. Para usá-la com critério, é preciso saber “ler devagar”, com atenção ao contexto, e é com os livros que se aprende isso. Essa leitura não é natural nem se aprende sozinho: exige modelos, isto é, professores presentes, que ensinem a ler. A internet depende, portanto, da escola e não a substitui.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...lp, id: 'disc_unicamp_2019_lp_q06', topicId: 'por_texto', subject: 'Português',
    topic: '“Xeque-mate”: ambivalência e senso comum',
    prompt: '“O xeque-mate - do persa shāh māt: o rei está morto - ocupa uma função controversa nas leis do jogo de xadrez. Trata-se de uma expressão que designa o lance final - é quando um dos reis não tem mais qualquer possibilidade de movimento. De saída, e nisso consiste o primeiro traço de ambivalência da expressão, a rigor, o rei não morre. (...) Em resumo, o xeque-mate é exatamente, negando o que enuncia a expressão, o lance anterior ao que podemos chamar de morte. Diferentemente do senso comum, que vê grandeza naquele que luta até o último instante - a saber, até a morte -, o jogador de xadrez deve ter a medida de seu esforço. Saber abandonar uma partida no momento certo, portanto, é uma demonstração de domínio da própria derrota. (...) Talvez seja este caráter inacabado - o jogo acaba sempre antes de acabar - que concede, afinal, ao jogo de xadrez, na forma de rito, a possibilidade de um eterno recomeçar.”\n(Adaptado de Victor da Rosa, “Xeque-mate”. Disponível em http://culturaebarbarie.org/sopro/verbetes/xequemate.html. Acessado em 04/09/2018. Texto encurtado.)',
    subItems: [
      { letter: 'a', prompt: 'Victor da Rosa afirma que há uma ambivalência na expressão “xeque-mate”. Explique-a.' },
      { letter: 'b', prompt: 'Explique, com dois argumentos, por que a posição do autor quanto à grandeza do jogo de xadrez contraria o senso comum.' },
    ],
    modelAnswer: [
      'Item a: pela origem, a expressão afirma que “o rei está morto”. No jogo, porém, o rei não morre: fica sem movimento possível, e a partida acaba um lance antes da morte. A expressão, portanto, anuncia uma morte que não acontece.',
      'Item b: 1) o senso comum admira quem luta até o último instante; para o autor, a grandeza está em medir o esforço e saber abandonar a partida na hora certa, o que mostra domínio da própria derrota. 2) O senso comum espera um desfecho completo, com a morte do vencido; no xadrez, o jogo termina sem que ela se concretize, e é esse caráter inacabado que permite sempre recomeçar.',
    ],
    suggestedMinutes: 12,
  },
  // Matemática
  {
    ...mat, id: 'disc_unicamp_2019_mat_q01', topicId: 'mat_funcoes', subject: 'Matemática',
    topic: 'Consumo de combustível: leitura de gráfico',
    prompt: 'A eficiência de um veículo pode ser avaliada pela quantidade de quilômetros que ele é capaz de percorrer com um litro de combustível. Tal eficiência depende de vários fatores, entre eles a velocidade adotada. O gráfico abaixo exibe o número de quilômetros percorridos por litro de combustível, para um determinado veículo, em função da velocidade.',
    figures: [fig('mat-q01', 'Gráfico da quilometragem por litro (km/l) em função da velocidade (km/h). A curva sobe de zero, passa por cerca de 10 km/l a 60 km/h, tem máximo de 20 km/l a 80 km/h, passa por 15 km/l a 100 km/h e desce a cerca de 6 km/l a 130 km/h.')],
    subItems: [
      { letter: 'a', prompt: 'Supondo que o veículo trafegue com velocidade constante de 100 km/h, determine quantos litros de combustível ele consome para percorrer 60 km.' },
      { letter: 'b', prompt: 'Considere que o veículo tenha 50 litros de combustível em seu tanque. Determine a sua autonomia máxima, isto é, a maior distância que ele pode percorrer, supondo que ele trafegue a uma velocidade constante.' },
    ],
    modelAnswer: [
      'Item a: pelo gráfico, a 100 km/h o veículo faz 15 km por litro. Consumo: 60 ÷ 15 = 4 litros.',
      'Item b: a autonomia é máxima na velocidade de maior rendimento. O pico do gráfico é de 20 km/l, a 80 km/h. Distância: 50 × 20 = 1 000 km.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...mat, id: 'disc_unicamp_2019_mat_q02', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Dado tetraédrico: soma prima e dado tendencioso',
    prompt: 'A figura abaixo representa um dado na forma de um tetraedro regular com os vértices numerados de 1 a 4. Em um lançamento desse dado, deve ser observado o número estampado no vértice superior.',
    figures: [fig('mat-q02', 'Foto de um dado preto em forma de tetraedro. Perto do vértice de cima aparece o número 4 nas duas faces visíveis; perto dos outros vértices visíveis aparecem os números 1, 2 e 3.')],
    subItems: [
      { letter: 'a', prompt: 'Considere a soma dos números obtidos em dois lançamentos de um dado tetraédrico. Determine de quantas maneiras essa soma pode resultar em um número primo.' },
      { letter: 'b', prompt: 'Seja pₙ a probabilidade de se observar o número n no lançamento de um dado tetraédrico tendencioso para o qual p₁ = 2p₂ = 3p₃ = 4p₄. Calcule essas quatro probabilidades.' },
    ],
    modelAnswer: [
      'Item a: as somas vão de 2 a 8, e as primas são 2, 3, 5 e 7. Soma 2: (1,1), 1 maneira. Soma 3: (1,2) e (2,1), 2 maneiras. Soma 5: (1,4), (2,3), (3,2) e (4,1), 4 maneiras. Soma 7: (3,4) e (4,3), 2 maneiras. Total: 1 + 2 + 4 + 2 = 9 maneiras.',
      'Item b: chame de k o valor comum. Então p₁ = k, p₂ = k/2, p₃ = k/3 e p₄ = k/4. A soma das probabilidades é 1: k(1 + 1/2 + 1/3 + 1/4) = 25k/12 = 1, logo k = 12/25. Portanto, p₁ = 12/25, p₂ = 6/25, p₃ = 4/25 e p₄ = 3/25.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...mat, id: 'disc_unicamp_2019_mat_q03', topicId: 'mat_funcoes', subject: 'Matemática',
    topic: 'Função quadrática: parâmetro e demonstração',
    prompt: 'Sabendo que c é um número real, considere a função quadrática f(x) = 2x² − 3x + c, definida para todo número real x.',
    subItems: [
      { letter: 'a', prompt: 'Determine todos os valores de c para os quais f(−1)·f(1) = f(−1) + f(1).' },
      { letter: 'b', prompt: 'Sejam p e q números reais distintos tais que f(p) = f(q). Prove que p e q não podem ser ambos números inteiros.' },
    ],
    modelAnswer: [
      'Item a: f(−1) = 2 + 3 + c = c + 5 e f(1) = 2 − 3 + c = c − 1. A condição fica (c + 5)(c − 1) = 2c + 4, ou seja, c² + 4c − 5 = 2c + 4, então c² + 2c − 9 = 0. Como Δ = 4 + 36 = 40, c = (−2 ± 2√10)/2. Logo, c = −1 + √10 ou c = −1 − √10.',
      'Item b: de f(p) = f(q) vem 2p² − 3p = 2q² − 3q, isto é, 2(p² − q²) = 3(p − q). Fatorando, 2(p − q)(p + q) = 3(p − q). Como p ≠ q, podemos dividir por p − q ≠ 0: p + q = 3/2. A soma de dois inteiros é sempre inteira, e 3/2 não é. Portanto, p e q não podem ser ambos inteiros.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...mat, id: 'disc_unicamp_2019_mat_q04', topicId: 'mat_geometria_analitica', subject: 'Matemática',
    topic: 'Interseção de retas e circunferência de diâmetro AB',
    prompt: 'No plano cartesiano, considere a reta r de equação 2x + y = 1 e os pontos de coordenadas A = (1, 4) e B = (3, 2).',
    subItems: [
      { letter: 'a', prompt: 'Encontre as coordenadas do ponto de intersecção entre a reta r e a reta que passa pelos pontos A e B.' },
      { letter: 'b', prompt: 'Determine a equação da circunferência na qual um dos diâmetros é o segmento AB.' },
    ],
    modelAnswer: [
      'Item a: a reta AB tem coeficiente angular (2 − 4)/(3 − 1) = −1 e equação y − 4 = −(x − 1), ou x + y = 5. Subtraindo essa equação de 2x + y = 1, obtemos x = −4 e, então, y = 9. O ponto é (−4, 9).',
      'Item b: o centro é o ponto médio de AB: ((1 + 3)/2, (4 + 2)/2) = (2, 3). O raio é metade de AB: AB = √(2² + 2²) = 2√2, logo R = √2. A equação é (x − 2)² + (y − 3)² = 2.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...mat, id: 'disc_unicamp_2019_mat_q05', topicId: 'mat_sequencias_matrizes', subject: 'Matemática',
    topic: 'Matriz, transposta e tangente',
    prompt: 'Sabendo que a e b são números reais, considere a matriz quadrada de ordem 2 cuja primeira linha é (1, 1) e cuja segunda linha é (a, b):\n\nA = [ 1  1 ; a  b ]\n\n(O ponto e vírgula separa as linhas da matriz.)',
    subItems: [
      { letter: 'a', prompt: 'Determine todos os valores de a e b para os quais AᵀA = AAᵀ, em que Aᵀ é a transposta da matriz A.' },
      { letter: 'b', prompt: 'Para a = b = 2, sejam k e θ números reais tais que A · [cos θ ; sen θ] = k · [cos θ ; sen θ], em que [cos θ ; sen θ] é a matriz coluna com cos θ na primeira linha e sen θ na segunda. Determine os possíveis valores de tan θ.' },
    ],
    modelAnswer: [
      'Item a: AᵀA = [1 + a²  1 + ab ; 1 + ab  1 + b²] e AAᵀ = [2  a + b ; a + b  a² + b²]. Igualando: 1 + a² = 2, 1 + ab = a + b e 1 + b² = a² + b². A primeira e a terceira dão a² = 1, então a = 1 ou a = −1. Se a = 1, a segunda vira 1 + b = 1 + b, válida para todo b. Se a = −1, vira 1 − b = −1 + b, e b = 1. Soluções: a = 1 com b real qualquer; ou a = −1 e b = 1.',
      'Item b: o sistema é cos θ + sen θ = k cos θ e 2(cos θ + sen θ) = k sen θ. Substituindo a primeira na segunda: 2k cos θ = k sen θ, ou k(2 cos θ − sen θ) = 0. Se k = 0, então cos θ + sen θ = 0 e tan θ = −1. Se k ≠ 0, então sen θ = 2 cos θ e tan θ = 2. Em nenhum caso cos θ é zero, pois o seno também seria. Logo, tan θ = −1 ou tan θ = 2.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...mat, id: 'disc_unicamp_2019_mat_q06', topicId: 'mat_geometria_espacial', subject: 'Matemática',
    topic: 'Cilindro: área total e progressão geométrica',
    prompt: 'Seja um cilindro circular reto com raio da base de comprimento r = 2 cm e altura de comprimento h. Seja d a maior distância entre dois pontos desse cilindro, como ilustra a figura abaixo.',
    figures: [fig('mat-q06', 'Cilindro reto com raio r da base e altura h. O segmento d liga um ponto da borda da base ao ponto oposto da borda de cima, passando pelo interior.')],
    subItems: [
      { letter: 'a', prompt: 'Supondo que o cilindro tenha volume igual a um litro, calcule sua área de superfície total.' },
      { letter: 'b', prompt: 'Determine o valor de d no caso em que (r, h, d) seja uma progressão geométrica.' },
    ],
    modelAnswer: [
      'Item a: um litro equivale a 1 000 cm³. De πr²h = 4πh = 1 000 vem h = 250/π cm. A área total é S = 2πr² + 2πrh = 8π + 4π · 250/π = (8π + 1 000) cm².',
      'Item b: d é a hipotenusa do triângulo de catetos 2r = 4 e h: d² = 16 + h². Na PG, h² = r · d = 2d. Então d² − 2d − 16 = 0, com Δ = 4 + 64 = 68 e d = (2 ± 2√17)/2 = 1 ± √17. Como d > 0, d = (1 + √17) cm.',
    ],
    suggestedMinutes: 12,
  },
  // História
  {
    ...his, id: 'disc_unicamp_2019_his_q01', topicId: 'his_idade_antiga', subject: 'História',
    topic: 'Hipátia de Alexandria e a política de Justiniano',
    prompt: '“Havia em Alexandria uma filósofa chamada Hipátia (...). Hipátia interrogava: ‘Por que as estrelas não caem do céu?’ E respondia: ‘Porque seguem a rota mais perfeita, que é o círculo do céu em torno da Terra, que, por sua vez, é centro do cosmos.’ Acreditando nesta tradição e movida pela curiosidade, ela instigava: ‘Se você não questiona aquilo em que acredita, não pode acreditar.’ Além disso, acrescentava: ‘Eu acredito na filosofia e é preciso nos livrarmos de todas as ideias preconcebidas de qualquer natureza.’ (...) Para o filósofo Pierre Hadot, o neoplatonismo foi um foco de resistência ao cristianismo. Essa resistência continuou até 529, quando o imperador Justiniano proibiu os pagãos de ensinar, fechou as escolas filosóficas de Atenas e passou a perseguir filósofos em Alexandria. Nesse contexto, a matemática Hipátia foi assassinada em 415, em Alexandria, por cristãos fanáticos.”\n(Adaptado de Salma Tannus Muchail, Notícias de Hipátia. Labrys, estudos feministas, v. 23, jan./jun. 2013. Acessado em 10/07/2017. Texto encurtado.)\n\nA partir do texto acima e de seus conhecimentos históricos e filosóficos,',
    subItems: [
      { letter: 'a', prompt: 'identifique dois princípios filosóficos defendidos por Hipátia;' },
      { letter: 'b', prompt: 'aponte e explique uma motivação do imperador Justiniano para perseguir correntes de pensamento não cristãs.' },
    ],
    modelAnswer: [
      'Item a: 1) a dúvida como caminho do conhecimento: é preciso questionar aquilo em que se acredita e abandonar ideias preconcebidas. 2) A ideia de um cosmos ordenado e perfeito, herdada da tradição grega: a Terra no centro e os astros em movimento circular, a “rota mais perfeita”.',
      'Item b: a motivação é a unidade política e religiosa do Império Bizantino. No cesaropapismo, o imperador também comandava a Igreja, e a fé cristã única servia de base para a sua autoridade e para as leis. Escolas e filosofias pagãs eram um centro de pensamento independente, visto como ameaça a essa unidade. Atenção às datas: Hipátia morreu em 415, mais de um século antes das medidas de Justiniano, de 529.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...his, id: 'disc_unicamp_2019_his_q02', topicId: 'his_moderna_iluminismo', subject: 'História',
    topic: 'O diário de Chimalpahin e os contatos culturais',
    prompt: 'Sobre o diário do indígena Chimalpahin, o historiador Serge Gruzinski escreveu:\n\n“Toda a obra do cronista transborda de anotações que desenham um imaginário planetário, cujas referências nos parecem muitas vezes inesperadas. Dois meses depois de ter evocado o assassinato do rei de França, em 15 de novembro de 1610, Chimalpahin dirige seu olhar para o Japão e anota: ‘Dom Rodrigo de Vivero, vindo do Japão, perto da China, fez sua entrada na Cidade do México. (...) ele trouxe, além disso, alguns japoneses com ele. Todos estavam vestidos como se vestiam lá, com uma espécie de colete e um cinto em torno da cintura, onde levavam sua katana de aço, uma espécie de espada. Não se mostravam tímidos, não eram pessoas calmas ou humildes, tinham, ao contrário, o aspecto de águias ferozes.’”\n(Adaptado de Serge Gruzinski, As quatro partes do mundo: história de uma mundialização. Belo Horizonte: Editora UFMG, São Paulo: Edusp, 2014, p. 36. Texto encurtado.)\n\nConsiderando o estudo histórico de Gruzinski e seus conhecimentos,',
    subItems: [
      { letter: 'a', prompt: 'identifique, a partir do texto, dois aspectos que caracterizam os contatos culturais;' },
      { letter: 'b', prompt: 'explique a importância do diário de Chimalpahin para a compreensão do processo de colonização da América.' },
    ],
    modelAnswer: [
      'Item a: 1) o encontro com o outro (alteridade): Chimalpahin nota diferenças de roupa, armas e comportamento e as traduz por referências que conhece, como “uma espécie de espada” e “águias ferozes”. 2) A circulação de pessoas, objetos e notícias em escala mundial: no México de 1610 chegam japoneses e notícias da morte do rei da França.',
      'Item b: o diário foi escrito por um indígena letrado, que observa e interpreta o mundo colonial. Ele permite estudar a colonização por um olhar não europeu e mostra os indígenas como sujeitos da história, e não apenas como vencidos. Revela ainda que a Cidade do México estava ligada à Europa e à Ásia, e que a colonização fez parte de uma primeira mundialização.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...his, id: 'disc_unicamp_2019_his_q03', topicId: 'his_imperialismo_guerras', subject: 'História',
    topic: 'A ideologia do progresso e a Primeira Guerra',
    prompt: '“O período de 1840 a 1890 é o do triunfo da ideologia do progresso, simultaneamente ao grande boom econômico e industrial do Ocidente.”\n(Adaptado de Jacques Le Goff, História e memória. Campinas: Editora da Unicamp, 1990, p. 204-245.)\n\nCom base no texto e em seus conhecimentos históricos,',
    subItems: [
      { letter: 'a', prompt: 'apresente duas características importantes do boom econômico e industrial do Ocidente entre 1840 e 1890;' },
      { letter: 'b', prompt: 'explique o ideário do progresso e o relacione com a Primeira Guerra Mundial.' },
    ],
    modelAnswer: [
      'Item a: 1) a Segunda Revolução Industrial, com aço, petróleo, eletricidade, indústria química e ferrovias, que chegou a países como Alemanha e Estados Unidos. 2) A expansão imperialista: as potências buscaram matérias-primas, mercados e áreas para investir capital na África e na Ásia. Também vale citar a formação de trustes e cartéis e a urbanização.',
      'Item b: era a crença de que a ciência, a técnica e a indústria levariam a humanidade a melhorar sempre, com a Europa como modelo de civilização. Essa crença justificou o imperialismo e alimentou a rivalidade entre as nações. A mesma indústria produziu metralhadoras, gases, tanques e submarinos. Com milhões de mortos, a guerra de 1914 a 1918 mostrou que o avanço técnico não garante avanço humano, e a confiança no progresso entrou em crise.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...his, id: 'disc_unicamp_2019_his_q04', topicId: 'his_republica_liberal_atual', subject: 'História',
    topic: 'Democracia racial e movimentos antirracistas',
    prompt: '“Desde a publicação do livro Casa-grande e senzala, em 1933, até o início da década de 1960, Gilberto Freyre gozou de um prestígio que poucos autores alcançaram em toda a história das letras brasileiras. A ‘questão racial’ se constituiu em um dos capítulos essenciais da intervenção do autor, contribuindo na maneira como o país pensou a sua diversidade, que o sociólogo chamou de ‘democracia étnica e social’.”\n(Adaptado de Alberto Luiz Schneider, Iberismo e luso-tropicalismo na obra de Gilberto Freyre. Revista de História da historiografia, v.1, n.1, dez. 2012, p. 75-93.)',
    subItems: [
      { letter: 'a', prompt: 'Identifique o pressuposto da tese da democracia racial e explique por que ela tem sido questionada no Brasil atual.' },
      { letter: 'b', prompt: 'Considerando o contexto internacional entre 1960 e 1990, identifique e descreva um movimento social cujas reivindicações políticas centraram-se em questões raciais.' },
    ],
    modelAnswer: [
      'Item a: o pressuposto é que a mestiçagem teria criado, no Brasil, uma convivência harmoniosa entre brancos, negros e indígenas, sem racismo. A tese é questionada porque esconde a violência da escravidão e o racismo que continua: a população negra tem, em média, renda menor, menos acesso à universidade e a cargos de poder, e é a maior vítima de homicídios. Ao negar o problema, a tese também dificulta políticas como as cotas.',
      'Item b: movimento pelos direitos civis nos Estados Unidos. Nos anos 1960, com líderes como Martin Luther King, a população negra fez marchas, boicotes e atos de desobediência civil contra a segregação e pelo direito ao voto. Conquistou a Lei dos Direitos Civis (1964) e a Lei do Direito ao Voto (1965). Outra resposta possível: a luta contra o apartheid na África do Sul, com o Congresso Nacional Africano e Nelson Mandela.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...his, id: 'disc_unicamp_2019_his_q05', topicId: 'his_primeira_republica_vargas', subject: 'História',
    topic: 'Messianismo no Nordeste e Cinema Novo',
    prompt: 'O cineasta Orlando Senna conta a experiência de ver a primeira exibição do filme Deus e o Diabo na Terra do Sol, de Glauber Rocha, em 1964: “era uma plateia pequena e nós vimos pela primeira vez (...) e foi aquele impacto pra vida inteira. Eu me lembro que quando o filme terminou de ser exibido, foi um silêncio enorme. Teve um silêncio, e depois de um tempo enorme, toda essa plateia chorando.”\n(Adaptado do filme O Guarani. Direção de Cláudio Marques e Marília Hughes. Salvador, 2008. Texto encurtado.)\n\nA partir do relato acima e de seus conhecimentos históricos, responda às questões.',
    subItems: [
      { letter: 'a', prompt: 'O filme de Glauber Rocha trata da figura do sertanejo, privilegiando o messianismo. Cite e explique dois elementos fundamentais do messianismo no Nordeste brasileiro entre as décadas de 1890 e 1930.' },
      { letter: 'b', prompt: 'O depoimento registra o impacto produzido pelo filme em sua primeira exibição, no dia 17 de março de 1964. Explique o significado cultural e político do Cinema Novo no Brasil dos anos 60.' },
    ],
    modelAnswer: [
      'Item a: 1) o líder religioso carismático, visto como enviado de Deus, que promete salvação e um mundo mais justo. É o caso de Antônio Conselheiro, em Canudos (1893-1897), e do beato José Lourenço, no Caldeirão, já nos anos 1930. 2) A exclusão social do sertanejo: latifúndio, seca, poder dos coronéis e ausência do Estado. As comunidades ofereciam terra, trabalho e proteção, e foram reprimidas pelas autoridades.',
      'Item b: na cultura, o Cinema Novo rompeu com o padrão de Hollywood e com as chanchadas. Fez filmes baratos e autorais, inspirados no neorrealismo italiano, com linguagem própria (“uma câmera na mão e uma ideia na cabeça”). Na política, levou à tela a fome, o sertão e a favela para denunciar a desigualdade e despertar a consciência do público. Depois do golpe de 1964, tornou-se também crítica à ditadura e sofreu censura.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...his, id: 'disc_unicamp_2019_his_q06', topicId: 'his_guerra_fria_contemporaneo', subject: 'História',
    topic: 'ACNUR: refugiados, cidadania e direitos humanos',
    prompt: '“A Agência da ONU para Refugiados (ACNUR) foi criada em dezembro de 1950 por resolução da Assembleia Geral das Nações Unidas. Iniciou suas atividades em janeiro de 1951. O Protocolo de 1967 reformou a Convenção de 1951 e expandiu o mandato da ACNUR para além das fronteiras europeias e das pessoas afetadas pela Segunda Guerra Mundial. Em 1995, a Assembleia Geral designou a ACNUR como responsável pela proteção e assistência dos apátridas em todo o mundo. Nas últimas décadas, os deslocamentos forçados atingiram níveis sem precedentes. Estatísticas recentes revelam que mais de 67 milhões de pessoas no mundo todo deixaram seus locais de origem por causa de conflitos, perseguições e graves violações de direitos humanos.”\n(Adaptado de http://www.acnur.org/portugues/convencao-de-1951/. Acessado em 31/08/2018.)',
    subItems: [
      { letter: 'a', prompt: 'Explique o contexto de criação da ACNUR e seu principal objetivo.' },
      { letter: 'b', prompt: 'Levando em consideração os princípios da ONU, relacione a condição de refugiado com a noção de cidadania e de direitos humanos.' },
    ],
    modelAnswer: [
      'Item a: a ACNUR surgiu depois da Segunda Guerra Mundial, que deixou milhões de deslocados na Europa: sobreviventes do nazismo, pessoas que perderam a casa e gente que ficou fora das novas fronteiras. Já era também o início da Guerra Fria. O objetivo era proteger e dar assistência aos refugiados, garantindo que não fossem devolvidos ao lugar onde corriam perigo.',
      'Item b: a cidadania dá direitos a quem pertence a um Estado. O refugiado perde, na prática, essa proteção: seu país o persegue ou não consegue protegê-lo, e no novo país ele ainda não é cidadão. Pelos princípios da ONU e pela Declaração Universal de 1948, os direitos humanos não dependem da nacionalidade. Por isso, quem busca refúgio deve ter vida, dignidade, trabalho, saúde e educação garantidos em qualquer lugar.',
    ],
    suggestedMinutes: 12,
  },
  // Geografia
  {
    ...geo, id: 'disc_unicamp_2019_geo_q01', topicId: 'geo_economica_brasil', subject: 'Geografia',
    topic: 'Agricultura irrigada e crédito rural',
    prompt: 'O gráfico abaixo apresenta a evolução da área irrigada nas cinco regiões geográficas brasileiras. De acordo com a Agência Nacional de Águas (ANA), a irrigação constitui atualmente o principal uso hídrico do país, tanto no total de retirada (46,2%) quanto no de consumo (67,2%). Nas regiões Sul e Nordeste, a incorporação de áreas irrigadas foi especialmente importante no Rio Grande do Sul e no Semiárido, respectivamente.\n(Gráfico adaptado de Conjuntura de Recursos Hídricos no Brasil 2017: Relatório Pleno. Agência Nacional de Águas (ANA), p. 59.)',
    figures: [fig('geo-q01', 'Gráfico de linhas da área total irrigada por região, de 1960 a 2015, em milhões de hectares. Valores em 2015: Sudeste 2.709.342; Sul 1.693.743; Nordeste 1.216.061; Centro-Oeste 1.183.973; Norte 194.001. O Sul lidera até perto de 1996 e o Sudeste dispara depois.')],
    subItems: [
      { letter: 'a', prompt: 'Indique a principal atividade agrícola irrigada no Rio Grande do Sul e no Semiárido nordestino, respectivamente.' },
      { letter: 'b', prompt: 'Aponte uma importante política governamental, adotada desde a década de 1960, que se destina à expansão da modernização agrícola brasileira. Do ponto de vista da estrutura fundiária, qual é a principal característica das propriedades que utilizam a irrigação no Sudeste brasileiro?' },
    ],
    modelAnswer: [
      'Item a: no Rio Grande do Sul, o arroz, cultivado por inundação. No Semiárido nordestino, a fruticultura (como manga e uva no vale do São Francisco), em boa parte para exportação.',
      'Item b: o crédito rural subsidiado, com juros mais baixos que os do mercado, usado para comprar máquinas, insumos e equipamentos de irrigação. No Sudeste, a irrigação predomina em médias e grandes propriedades, muitas de monocultura, como a da cana-de-açúcar.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...geo, id: 'disc_unicamp_2019_geo_q02', topicId: 'geo_geopolitica_regional', subject: 'Geografia',
    topic: 'Separatismo na Espanha e novos nacionalismos',
    prompt: 'A Espanha é um Estado unitário multinacional constituído por grupos étnicos regionais. Entretanto, em diversos momentos a unidade territorial espanhola esteve ameaçada, sobretudo com as reivindicações de independência de comunidades autônomas. A questão nacional espanhola, e de muitos outros países onde avançam movimentos separatistas, reacende o debate contemporâneo sobre os Estados nacionais e o nacionalismo em suas distintas facetas, especialmente em um contexto de globalização.',
    subItems: [
      { letter: 'a', prompt: 'Identifique as duas principais regiões autônomas espanholas que historicamente reivindicam independência e sua constituição como Estados nacionais.' },
      { letter: 'b', prompt: 'Além de movimentos nacionalistas que reivindicam independência e a formação de novos países, aponte duas outras expressões de nacionalismo que se tornaram mais frequentes com a globalização.' },
    ],
    modelAnswer: [
      'Item a: a Catalunha e o País Basco.',
      'Item b: 1) a xenofobia: discursos e políticas contra imigrantes e refugiados, vistos como ameaça ao emprego e à identidade nacional. 2) O protecionismo econômico: tarifas e barreiras para defender a produção do país da concorrência estrangeira. Também é aceita a defesa da língua e da cultura nacionais diante da padronização cultural.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...geo, id: 'disc_unicamp_2019_geo_q03', topicId: 'geo_climatologia_socioambiental', subject: 'Geografia',
    topic: 'Frente fria, friagem e Zona de Convergência Intertropical',
    prompt: 'A movimentação das massas de ar é responsável pelas mudanças no tempo atmosférico. O mapa abaixo mostra a dinâmica dos sistemas atmosféricos na América do Sul em maio de 2018. Observe o deslocamento dessas massas de ar sobre o território brasileiro e responda às questões a seguir.\n(Mapa adaptado de CPTEC/INPE, 2018.)',
    figures: [fig('geo-q03', 'Mapa dos sistemas atmosféricos da América do Sul em 20 de maio de 2018. Uma frente fria se estende do Atlântico, passa pelo litoral do Sudeste e pelo interior do Brasil e chega à Amazônia ocidental, perto de 10° S. Há outra frente fria no sul da Argentina. A Zona de Convergência Intertropical aparece sobre o Atlântico, ao norte do equador, junto ao extremo norte do Brasil.')],
    subItems: [
      { letter: 'a', prompt: 'Explique o que é uma frente fria e, considerando o alcance e o deslocamento da frente fria até a região Norte do Brasil, indique qual é o fenômeno representado no mapa.' },
      { letter: 'b', prompt: 'A Zona de Convergência Intertropical resulta do encontro dos ventos alísios. Onde se originam os ventos alísios? Qual sua principal consequência para as condições meteorológicas da faixa equatorial?' },
    ],
    modelAnswer: [
      'Item a: frente fria é a faixa de contato em que uma massa de ar frio avança e empurra o ar mais quente. O ar quente, mais leve, sobe, forma nuvens e provoca chuva; depois, a temperatura cai. Quando o ar frio, de origem polar, chega à Amazônia, o fenômeno é a friagem.',
      'Item b: os alísios se originam nas zonas de alta pressão próximas aos trópicos, em torno de 30° de latitude nos dois hemisférios, e sopram para o equador. Ao convergirem, trazem umidade do oceano; o ar quente e úmido sobe, resfria-se e condensa. A consequência é muita nebulosidade e grande volume de chuva na faixa equatorial.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...geo, id: 'disc_unicamp_2019_geo_q04', topicId: 'geo_hidrogeografia', subject: 'Geografia',
    topic: 'Infiltração, escoamento e inundação',
    prompt: 'Considerando a figura abaixo, responda às questões a seguir.\n(Fonte: James F. Petersen, Dorothy Sack e Robert E. Glabler, Fundamentos de Geografia Física. São Paulo: Cengage Learning, 2014, p. 332.)',
    figures: [fig('geo-q04', 'Corte de um terreno com dois cenários. Cenário A: relevo quase plano, com árvores, camada de detritos e solo espesso sobre o leito rochoso; há interceptação da chuva pelas copas, infiltração e uma pequena corrente superficial. Cenário B: encosta inclinada, sem vegetação, com o leito rochoso exposto; a seta da corrente superficial é maior.')],
    subItems: [
      { letter: 'a', prompt: 'Em qual dos cenários indicados na figura é possível identificar baixa infiltração da água e alto escoamento superficial? Aponte uma característica da superfície que é responsável por esse processo.' },
      { letter: 'b', prompt: 'Em uma situação de chuvas torrenciais nas áreas urbanas podem ocorrer alagamentos e inundações. Defina inundação, e indique em que outros corpos hídricos, além dos rios, esse fenômeno pode ocorrer.' },
    ],
    modelAnswer: [
      'Item a: no cenário B. A característica principal é a maior inclinação do terreno: a água ganha velocidade e tem menos tempo para infiltrar. A rocha exposta, sem solo nem vegetação, reforça o processo.',
      'Item b: inundação é o transbordamento de um corpo hídrico, cuja água cobre áreas que normalmente ficam secas. É diferente do alagamento, que é o acúmulo de água por falha na drenagem. Além dos rios, pode ocorrer em lagos, açudes e barragens (represas).',
    ],
    suggestedMinutes: 9,
  },
  {
    ...geo, id: 'disc_unicamp_2019_geo_q05', topicId: 'geo_populacao_urbana_brasil', subject: 'Geografia',
    topic: 'Urbanização por regiões e rede urbana',
    prompt: 'O gráfico abaixo mostra a evolução da urbanização brasileira por regiões. No segundo grupo de colunas, a prova comentada traz por engano o rótulo “Centro-Oeste” no lugar do ano: esse grupo é o de 1950.\n(Fonte: Instituto Brasileiro de Geografia e Estatística, IBGE.)',
    figures: [fig('geo-q05', 'Gráfico de colunas da taxa de urbanização, em %, por região, nos censos de 1940, 1950, 1960, 1970, 1980, 1991, 2000 e 2010. Valores aproximados. 1950: Sudeste 47, Centro-Oeste 24, Sul 29, Nordeste 26, Norte 31. 1970: Sudeste 73, Centro-Oeste 48, Sul 44, Nordeste 42, Norte 45. 1980: Sudeste 83, Centro-Oeste 68, Sul 62, Nordeste 50, Norte 52. 2010: Sudeste 93, Centro-Oeste 89, Sul 85, Nordeste 73, Norte 74.')],
    subItems: [
      { letter: 'a', prompt: 'Até o Censo de 1970, verificava-se uma clara concentração regional do fenômeno de urbanização. A partir do Censo de 1980, outro processo é observado na dinâmica urbana brasileira. Que processo é esse? O Censo de 1950 indicava a região Centro-Oeste como a menos urbanizada do país; o Censo de 2010 a coloca na segunda posição em taxa de urbanização. Qual foi a atividade econômica responsável por essa urbanização?' },
      { letter: 'b', prompt: 'Como reflexo da expansão das atividades econômicas, a rede urbana brasileira se tornou mais complexa a partir dos anos 1970. Explique o que é rede urbana e indique qual o papel de Goiânia na hierarquia da rede urbana do Centro-Oeste.' },
    ],
    modelAnswer: [
      'Item a: é a desconcentração, ou interiorização, da urbanização: as cidades crescem também fora do Sudeste e longe do litoral. No Centro-Oeste, a atividade responsável foi o agronegócio (soja, milho, algodão e pecuária). Mecanizado, ele emprega pouco no campo e gera nas cidades comércio, serviços e indústrias ligados à produção.',
      'Item b: rede urbana é o conjunto de cidades ligadas entre si por fluxos de pessoas, mercadorias, serviços, capital e informação, apoiados em transportes e comunicações. Ela tem hierarquia: algumas cidades influenciam outras. Goiânia é metrópole regional: polariza o entorno com saúde, educação superior, comércio e serviços, e liga as cidades menores às metrópoles nacionais.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...geo, id: 'disc_unicamp_2019_geo_q06', topicId: 'geo_globalizacao_economica', subject: 'Geografia',
    topic: 'Terceirização e precarização do trabalho',
    prompt: '“O capitalismo financeirizado e globalizado, particularmente nas últimas quatro décadas, vem apresentando um movimento tendencial em que informalidade e precarização tornaram-se mecanismos recorrentes. E a terceirização irrestrita do trabalho vem se consolidando como uma ferramenta que elimina a distinção entre atividades-meio e atividades-fim.”\n(Adaptado de Ricardo Antunes, A sociedade da terceirização total. Revista da ABET, v. 14, n. 1, jan./jun. 2015, p. 9.)',
    subItems: [
      { letter: 'a', prompt: 'Terceirização e precarização são fenômenos interligados, porém distintos. O que é terceirização e o que é precarização do trabalho?' },
      { letter: 'b', prompt: 'Na atividade industrial ou setor secundário, o que são atividades-meio e atividades-fim?' },
    ],
    modelAnswer: [
      'Item a: terceirização é passar para outra empresa uma atividade que a própria empresa poderia fazer; quem trabalha tem vínculo com a contratada, e não com quem usa o serviço. Precarização é a piora das condições de trabalho: perda de direitos, salários menores, jornadas longas, insegurança no emprego e ambiente insalubre. As duas se ligam porque o trabalho terceirizado costuma ter menos direitos e salários mais baixos.',
      'Item b: atividades-meio são as de apoio, que não fazem parte do objetivo da empresa, como limpeza, segurança e refeitório. Atividades-fim são as que realizam esse objetivo. Numa montadora, por exemplo, a montagem dos carros é atividade-fim, e a vigilância da fábrica é atividade-meio.',
    ],
    suggestedMinutes: 10,
  },
  // Ciências Biológicas
  {
    ...bio, id: 'disc_unicamp_2019_bio_q01', topicId: 'bio_evolucao', subject: 'Biologia',
    topic: 'TRAPPIST-1f: condições para a vida e evolução imprevisível',
    prompt: 'Em 2017, um grupo de astrônomos europeus detectou sete planetas orbitando uma estrela da Via Láctea denominada TRAPPIST-1. Reproduzimos abaixo algumas informações extraídas desse estudo.\n\n- As estimativas das massas dos seis planetas mais próximos da estrela sugerem fortemente uma composição rochosa.\n- Em especial, três planetas têm irradiações estelares* muito próximas das de Vênus, Terra e Marte.\n- Supondo condições atmosféricas semelhantes às da Terra, deduziu-se que um desses três planetas, denominado TRAPPIST-1f, pode ter oceanos de água em forma líquida na superfície.\n\n* irradiação estelar é a potência de energia recebida da estrela por unidade de área do planeta.\n(Fonte: Michael Gillon e outros, Seven temperate terrestrial planets around the nearby ultracool dwarf star TRAPPIST-1. Nature, v. 542, p. 456–460, fev. 2017.)',
    subItems: [
      { letter: 'a', prompt: 'O estudo sugere que o planeta TRAPPIST-1f pode ter sido palco do surgimento de formas de vida semelhantes às da Terra. Levando em conta apenas as características encontradas atualmente em todos os organismos vivos, explique a importância de duas características físicas ou químicas presentes no planeta TRAPPIST-1f para a biologia dos organismos vivos como nós os conhecemos.' },
      { letter: 'b', prompt: 'Uma teoria altamente controversa, denominada panspermia, sugere que a vida existe em vários lugares do Universo e pode ter-se disseminado entre planetas e sistemas estelares, carregada por meteoros. Considerando plausível tal teoria, se dois planetas com características semelhantes fossem semeados simultaneamente pelos mesmos micro-organismos, não necessariamente possuiriam as mesmas formas de vida bilhões de anos depois. Explique por que, incluindo em sua resposta pelo menos um fator que leva a evolução biológica a ser imprevisível. Qual a relação entre mutações e variabilidade genética, condição essencial para a evolução biológica?' },
    ],
    modelAnswer: [
      'Item a: 1) água líquida: é o principal componente das células e o solvente em que ocorrem as reações do metabolismo e o transporte de substâncias. 2) Composição rochosa: as rochas fornecem minerais, como fósforo, magnésio, ferro e potássio, usados em ácidos nucleicos, ATP, enzimas e no equilíbrio das células.',
      'Item b: a evolução depende de eventos ao acaso. As mutações são aleatórias, e a deriva genética e as catástrofes ambientais também mudam as populações sem direção definida. Assim, em cada planeta surgiriam variantes diferentes, e a seleção natural agiria sobre materiais diferentes. A mutação é a fonte primária da variabilidade: ela cria novos alelos, sobre os quais atuam a seleção e a deriva.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2019_bio_q02', topicId: 'bio_biotecnologia', subject: 'Biologia',
    topic: 'Degradação de plástico: lagartas, PETase e transgenia',
    prompt: 'Em um estudo inicial, verificou-se que lagartas vivas da mariposa Galleria mellonella são capazes de reduzir a massa de sacolas plásticas de PE. Posteriormente, lagartas dessa espécie foram maceradas para produzir um extrato líquido, que foi então depositado por 10 horas sobre um pedaço de PE. O gráfico abaixo mostra a massa restante por cm² de PE na ausência e na presença do extrato após 10 horas.\n(Fontes: Paolo Bombelli e outros, Current Biology, v. 27, p. R283–R293, abr. 2017. Harry P. Austin e outros, PNAS, v. 115, p. E4350-E4357, maio 2018.)',
    figures: [fig('bio-q02', 'Gráfico de colunas da massa de PE, em mg por cm², após 10 horas: 1,0 sem extrato e 0,9 com extrato. O eixo vertical começa em 0,8.')],
    subItems: [
      { letter: 'a', prompt: 'Por que os dados do gráfico confirmam que a redução da massa das sacolas plásticas causada pela presença das lagartas vivas não é resultado apenas da mastigação mecânica pelos insetos? Considerando que a taxa de degradação de PE definida no gráfico permanece constante, quantas horas seriam necessárias para uma quantidade suficiente de extrato degradar todo o pedaço de PE? Explique.' },
      { letter: 'b', prompt: 'Mais recentemente, um grupo de pesquisadores descobriu uma bactéria encontrada em aterros sanitários no Japão, denominada Ideonella sakaiensis, capaz de fragmentar o PET em unidades menores, processo que depende de uma enzima específica, chamada PETase. Foi sugerido que o genoma da I. sakaiensis poderia ser utilizado para a criação de uma bactéria transgênica a ser empregada em processos industriais de reciclagem de resíduos plásticos. O que é transgenia? Para criar tal bactéria transgênica, que parte do genoma da I. sakaiensis seria essencial?' },
    ],
    modelAnswer: [
      'Item a: o extrato vem de lagartas maceradas, que não mastigam. Mesmo assim, a massa do plástico caiu de 1,0 para 0,9 mg/cm²: há, portanto, substâncias no corpo da lagarta que degradam o PE. Em 10 horas some 0,1 mg/cm², ou seja, 0,01 mg/cm² por hora. Para degradar 1,0 mg/cm², são necessárias 1,0 ÷ 0,01 = 100 horas.',
      'Item b: transgenia é a transferência de um gene de uma espécie para o genoma de outra, que passa a produzir a característica codificada por ele. O trecho essencial é o gene que codifica a enzima PETase. Atenção: transfere-se o gene (DNA), e não a enzima.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2019_bio_q03', topicId: 'bio_zoologia', subject: 'Biologia',
    topic: 'Anelídeos, platelmintos e moluscos: características e cladograma',
    prompt: 'Organismos vivos são classificados em grupos taxonômicos, que devem preferencialmente refletir as relações de parentesco evolutivo entre as espécies.\n\nNa tabela da figura, os espaços em cinza são os que devem ser preenchidos. Uma das colunas X e Y representa moluscos; a outra, platelmintos. O que a tabela já informa:\n\n- Celoma — X: celomados; Y: acelomados.\n- Simetria — X: bilateral; Y: bilateral.\n- Larva — X: trocófora; anelídeos: trocófora; Y: tipo varia com a espécie.\n- Sistema circulatório — anelídeos: presente.\n- Sistema digestório — X: completo; Y: incompleto.\n- Carapaça calcária — X: presente (algumas espécies); anelídeos: ausente; Y: ausente.\n- Eixo ântero-posterior — X: variável; anelídeos: definido.\n- Segmentação — X: ausente; Y: ausente.',
    figures: [fig('bio-q03', 'Parte a: tabela de características de X, anelídeos e Y, com espaços em cinza para preencher: celoma, simetria, sistema digestório e segmentação dos anelídeos; sistema circulatório de X e de Y; eixo ântero-posterior de Y; e um exemplo de organismo para cada grupo. Parte b: diagrama ramificado com três pontas. A da esquerda, em branco, separa-se primeiro; a do meio, anelídeos, e a da direita, em branco, saem de um mesmo ramo.')],
    subItems: [
      { letter: 'a', prompt: 'A tabela contém características presentes em anelídeos, platelmintos e moluscos. Preencha corretamente todos os espaços em cinza na tabela, referentes às características listadas na primeira coluna, de acordo com as opções indicadas na segunda coluna. Atenção: há duas colunas denominadas X e Y; uma representa moluscos e a outra representa platelmintos.' },
      { letter: 'b', prompt: 'Um dos critérios para a construção do diagrama (parte b da figura) é o número de características compartilhadas entre pares de grupos taxonômicos. Diga qual dos dois grupos, moluscos ou platelmintos, ocupa cada retângulo em branco do diagrama e explique o que representa esse tipo de diagrama.' },
    ],
    modelAnswer: [
      'Item a: X são os moluscos (celomados, alguns com concha) e Y, os platelmintos (acelomados). Anelídeos: celomados; simetria bilateral; sistema digestório completo; segmentação presente; exemplo: minhoca. Moluscos (X): sistema circulatório presente; exemplo: caracol. Platelmintos (Y): sistema circulatório ausente; eixo ântero-posterior definido; exemplo: planária.',
      'Item b: platelmintos no retângulo da esquerda e moluscos no da direita. O diagrama é um cladograma: representa uma hipótese sobre o parentesco evolutivo entre os grupos, e cada nó indica um ancestral comum. Moluscos e anelídeos ficam juntos porque compartilham mais características, como celoma, larva trocófora e sistema digestório completo, e têm um ancestral comum mais recente entre si do que com os platelmintos.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2019_bio_q04', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Micorriza: mutualismo e alternativa aos fertilizantes',
    prompt: 'Plantas são capazes de absorver nutrientes do solo pelas raízes. Em muitas espécies vegetais, as raízes são infectadas por fungos, estabelecendo uma interação entre organismos denominada micorriza.\n(Fonte: D. S. Hayman e outros, Plant Growth Responses to Vesicular-Arbuscular Mycorrhiza. VI. Effect of Light and Temperature. The New Phytologist, v. 73, p. 71-80, jan. 1974.)',
    figures: [fig('bio-q04', 'Três gráficos. A: altura da planta, em cm, em 10 semanas; com micorriza, vai de 4 a cerca de 14; sem micorriza, de 4 a cerca de 8. B: a emissão do gás-estufa N₂O cresce com o uso de fertilizantes, de cerca de 5 a 11 kg por hectare. C: água de um lago próximo a área de plantio, de abril a agosto; o fósforo vindo de fertilizantes sobe e o oxigênio dissolvido cai de cerca de 12 mg/L a zero.')],
    subItems: [
      { letter: 'a', prompt: 'Os efeitos das micorrizas sobre o crescimento vegetal podem ser avaliados a partir da figura A. Utilizando os dados fornecidos na figura, explique as consequências da micorriza para a planta. Que tipo de interação ecológica caracteriza a micorriza? Justifique, informando em sua resposta se a interação é positiva, negativa ou neutra para cada organismo envolvido.' },
      { letter: 'b', prompt: 'O Brasil é um dos países que mais consomem fertilizantes sintéticos no mundo. Com base nas figuras A, B e C, explique por que a bioinoculação de fungos no solo pode ser uma alternativa ao uso de fertilizantes. Indique em sua explicação ao menos um efeito para as plantas e um efeito para o ambiente.' },
    ],
    modelAnswer: [
      'Item a: com micorriza, a planta cresce mais: chega a cerca de 14 cm em 10 semanas, contra cerca de 8 cm sem o fungo. Isso ocorre porque as hifas aumentam a absorção de água e nutrientes minerais. A interação é mutualismo, positiva para os dois: a planta recebe nutrientes e o fungo recebe compostos orgânicos da fotossíntese.',
      'Item b: o fungo inoculado forma micorrizas e aumenta a absorção de nutrientes; a planta cresce mais (figura A) com menos fertilizante. Para o ambiente, usar menos fertilizante reduz a emissão de N₂O, um gás do efeito estufa (figura B), e reduz o fósforo que chega aos lagos. Isso evita a eutrofização e mantém o oxigênio dissolvido de que os seres aeróbios precisam (figura C).',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2019_bio_q05', topicId: 'bio_estrutura_fisio_celular', subject: 'Biologia',
    topic: 'Microtúbulos, MAPs e plasticidade neuronal',
    prompt: 'Os microtúbulos, parte do citoesqueleto, estão envolvidos em diversas etapas da diferenciação de neurônios, incluindo a origem e a função de seus prolongamentos celulares ― dendritos e axônios. As proteínas associadas aos microtúbulos (MAPs) têm funções essenciais nas células neuronais, podendo ser divididas em três famílias ― MAP1, MAP2 e tau.\n\nAs distribuições subcelulares de tau, MAP2 e um tipo de MAP1 (MAP1B) durante a diferenciação neuronal são representadas na figura abaixo.\n\nLegenda: Fase 1-2: célula precursora neural, com prolongamentos do tipo lamelipódio e futuros neuritos; Fase 3: neurônio com polaridade, com axônio e neuritos; Fase 4: neurônio maduro, com dendritos formados a partir dos neuritos e axônio ramificado. Os gráficos de barras representam a quantidade das MAPs, conforme legenda no painel C.\n(Fonte: L. Penazzi e outros, International Review of Cell and Molecular Biology, v. 321, p. 89–169, 2016.)',
    figures: [fig('bio-q05', 'Três painéis com pequenos gráficos de barras de tau (preto), MAP2 (cinza) e MAP1B (branco). Fase 1-2: célula sem axônio, com pouco das três. Fase 3: nos neuritos, a barra maior é a cinza; no axônio, a preta. Fase 4: nos dendritos, a barra cinza é a maior e as outras são pequenas; no axônio, a preta é muito maior que as outras.')],
    subItems: [
      { letter: 'a', prompt: 'Cite pelo menos dois papéis dos microtúbulos em uma célula eucariótica, diferentes daqueles mencionados acima. Na fase 4, qual MAP é encontrada em maior quantidade nos dendritos?' },
      { letter: 'b', prompt: 'Qual é a principal função dos axônios? Plasticidade neuronal é a capacidade do sistema nervoso de se modificar estrutural e funcionalmente ao longo de seu desenvolvimento, ou quando sujeito a novas experiências. De que forma os dendritos e os axônios participam ativamente desse processo?' },
    ],
    modelAnswer: [
      'Item a: 1) formam o fuso, que movimenta os cromossomos na mitose e na meiose. 2) Formam cílios e flagelos, responsáveis por movimento. Também servem de trilho para o transporte de vesículas e organelas e ajudam a manter a forma da célula. Na fase 4, a MAP mais abundante nos dendritos é a MAP2.',
      'Item b: o axônio conduz o impulso nervoso do corpo celular até as terminações, onde o sinal passa para outra célula. Na plasticidade, axônios e dendritos formam, reforçam, enfraquecem ou desfazem sinapses: podem crescer, ramificar-se e mudar as conexões entre os neurônios. Assim, os circuitos se reorganizam com o desenvolvimento e a experiência, como na aprendizagem.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2019_bio_q06', topicId: 'bio_codigo_genetico_sintese', subject: 'Biologia',
    topic: 'Imagem armazenada em DNA: dupletos e códons',
    prompt: 'Recentemente, foi criado um sistema que emprega moléculas sintéticas de DNA para armazenar dados de textos, imagens ou vídeos simples. Nesse sistema, qualquer trecho compreendido entre 5 bases A na sequência da molécula sintética de DNA é chamado códex, o qual tem a estrutura genérica da primeira figura.\n\nA primeira base de cada códex é o pixet, que indica qual das três linhas de pixels da imagem o códex representa: G indica a primeira linha (1), C indica a segunda linha (2) e T indica a terceira linha (3). Após o pixet, o códex inclui 19 conjuntos de duas bases (dupletos), nomeados de a até s; cada dupleto representa um pixel gráfico na imagem.\n\nPor exemplo, a imagem da segunda figura foi codificada pela sequência de DNA a seguir (apenas uma das fitas é apresentada; as quebras de linha separam os três códex):\n\nAAAAA CTTTATTTTCCTTTTTTACACTTGGTTTTGTGTTTGGTT\nAAAAA TCCTTTGTTAGCCTTCCTTTTTTCATTTTGTGTTTAGAG\nAAAAA GTTTATTTTCGTTTTTCGCGCTCGCCGTTCGCGTTGCCG AAAAA',
    figures: [
      fig('bio-q06', 'Exemplo de códex entre duas sequências AAAAA: G TT TA TT TT CG TT TT TC GC GC TC GC CG TT CG CG TT GC CG. A primeira base, G, é o pixet; os 19 dupletos seguintes estão identificados pelas letras de a até s.'),
      fig('bio-q06b', 'Imagem de três linhas (1, 2 e 3) e 19 colunas (a até s) de pixels, que juntos formam a palavra UNICAMP. Na linha 1, os pixels das colunas e, m, o, p e s são triângulos pretos com o ângulo reto no canto inferior esquerdo.'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Qual a sequência de bases do dupleto que representa os pixels em forma de triângulo preto com o ângulo reto no canto inferior esquerdo? Explique, em termos da deterioração da imagem, por que a inserção de uma base extra logo após o primeiro dupleto de um códex da sequência de DNA acima é mais grave que a deleção do último dupleto desse códex.' },
      { letter: 'b', prompt: 'Compare o funcionamento dos dupletos do sistema descrito acima com o funcionamento dos códons na codificação de aminoácidos em organismos vivos. Qual organela catalisa o processo de tradução?' },
    ],
    modelAnswer: [
      'Item a: CG. Na linha 1 (códex iniciado por G), esses triângulos estão em e, m, o, p e s, e todos esses dupletos são CG. A base extra logo após o primeiro dupleto desloca a leitura de duas em duas: os 18 pixels seguintes passam a ser lidos errado, e quase toda a linha se perde. Sem o último dupleto, os anteriores continuam corretos e só o último pixel da linha desaparece.',
      'Item b: nos dois casos, a sequência de bases é lida em blocos de tamanho fixo, na ordem e sem sobreposição. No sistema, cada bloco de duas bases corresponde a um pixel. Nos seres vivos, cada bloco de três bases do RNA mensageiro, o códon, corresponde a um aminoácido ou ao fim da tradução. A tradução é catalisada pelo ribossomo.',
    ],
    suggestedMinutes: 16,
  },
  // Física
  {
    ...fis, id: 'disc_unicamp_2019_fis_q01', topicId: 'fis_cinematica', subject: 'Física',
    topic: 'Travessia de pedestres: movimento uniformemente variado',
    prompt: 'Nos cruzamentos de avenidas das grandes cidades é comum encontrarmos, além dos semáforos tradicionais de controle de tráfego de carros, semáforos de fluxo de pedestres, com cronômetros digitais que marcam o tempo para a travessia na faixa de pedestres.',
    subItems: [
      { letter: 'a', prompt: 'No instante em que o semáforo de pedestres se torna verde e o cronômetro inicia a contagem regressiva, uma pessoa encontra-se a uma distância d = 20 m do ponto de início da faixa de pedestres, caminhando a uma velocidade inicial v₀ = 0,5 m/s. Sabendo que ela inicia a travessia da avenida com velocidade v = 1,5 m/s, calcule a sua aceleração constante no seu deslocamento em linha reta até o início da faixa.' },
      { letter: 'b', prompt: 'Considere agora uma pessoa que atravessa a avenida na faixa de pedestres, partindo de um lado da avenida com velocidade inicial v₀ = 0,4 m/s e chegando ao outro lado com velocidade final v = 1,2 m/s. O pedestre realiza todo o percurso com aceleração constante em um intervalo de tempo de t = 15 s. Construa o gráfico da velocidade do pedestre em função do tempo e, a partir do gráfico, calcule a largura da avenida.' },
    ],
    modelAnswer: [
      'Item a: como o tempo não é dado, use Torricelli: v² = v₀² + 2ad. Então 1,5² = 0,5² + 2 · a · 20, ou 2,25 − 0,25 = 40a, e a = 0,05 m/s².',
      'Item b: o gráfico v × t é um segmento de reta que vai do ponto (0 s; 0,4 m/s) ao ponto (15 s; 1,2 m/s). A largura é a área sob ele, um trapézio: d = (0,4 + 1,2)/2 · 15 = 0,8 · 15 = 12 m.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...fis, id: 'disc_unicamp_2019_fis_q02', topicId: 'fis_gravitacao_circular', subject: 'Física',
    topic: 'Sonda Parker: lei das áreas e catapulta gravitacional',
    prompt: 'Em agosto de 2018 a Nasa lançou a Sonda Solar Parker, destinada a investigar o Sol, passando pela coroa solar. A sonda seguirá uma trajetória dando várias voltas em torno do Sol, em órbitas elípticas com grande excentricidade.',
    figures: [
      fig('fis-q02', 'Figura A: órbita elíptica com o Sol perto da ponta esquerda. A área A₁ é varrida no trecho d₁, junto ao Sol; a área A₂, longa e estreita, é varrida no trecho d₂, na ponta oposta.'),
      fig('fis-q02b', 'Figura B. Antes: o corpo M se move para a direita com velocidade v₀, e o corpo m, à frente dele, se move para a esquerda com velocidade −v₀. Depois: m contornou M e os dois se movem para a direita, M com velocidade V_A e m com velocidade V_B, à frente.'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Considere um corpo que descreve uma órbita elíptica em torno do Sol, como ilustra a figura A. A área da elipse varrida pela linha que liga o corpo ao Sol no trecho 2 é o dobro da área varrida no trecho 1 (A₂ = 2 × A₁); já as distâncias percorridas nos trechos são tais que d₂ = 0,8 × d₁. Se a velocidade escalar média do corpo no trecho 1 é igual a v₁ = 172.000 km/h, quanto vale a velocidade escalar média no trecho 2?' },
      { letter: 'b', prompt: 'A sonda terá sua velocidade modificada (sem consumo adicional de combustível) nas passagens próximas ao planeta Vênus, explorando o efeito conhecido como catapulta gravitacional. Para ilustrar esse efeito, considere dois corpos de massas M e m, inicialmente com velocidades de mesmo módulo (v₀), mesma direção e sentidos contrários. Após a aproximação, os corpos se afastam com velocidades de módulos V_A e V_B, seguindo na mesma direção inicial, conforme mostra a figura B. Como a energia cinética se conserva, a velocidade de afastamento dos corpos é igual à de aproximação: 2v₀ = V_B − V_A. Encontre a velocidade V_B da massa m em termos de M, m e v₀. Em seguida, use M = 100m e encontre a razão V_B/v₀.' },
    ],
    modelAnswer: [
      'Item a: pela segunda lei de Kepler, áreas iguais são varridas em tempos iguais. Como A₂ = 2A₁, Δt₂ = 2Δt₁. Então v₂ = d₂/Δt₂ = 0,8d₁/(2Δt₁) = 0,4 · v₁ = 0,4 · 172 000 = 68 800 km/h.',
      'Item b: a quantidade de movimento se conserva: Mv₀ − mv₀ = M·V_A + m·V_B. Do enunciado, V_A = V_B − 2v₀. Substituindo: Mv₀ − mv₀ = M·V_B − 2Mv₀ + m·V_B, logo V_B = (3M − m)v₀/(M + m). Com M = 100m, V_B/v₀ = 299/101 ≈ 2,96: a massa menor sai quase três vezes mais rápida.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...fis, id: 'disc_unicamp_2019_fis_q03', topicId: 'fis_termodinamica_gases', subject: 'Física',
    topic: 'Ciclo de refrigeração: gás ideal e trabalho pela área',
    prompt: 'Nas proximidades do Sol, a Sonda Solar Parker estará exposta a altas intensidades de radiação e a altas temperaturas. Diversos dispositivos serão usados para evitar o aquecimento excessivo dos equipamentos a bordo da sonda, entre eles um sistema de refrigeração. Um refrigerador opera através da execução de ciclos termodinâmicos.',
    figures: [fig('fis-q03', 'Gráfico quadriculado de pressão (vertical) por volume (horizontal), com um ciclo fechado percorrido no sentido 1, 2, 3, 4, 1. De 1 (V₁, P₁) a 2 (V₂, P₁), segmento horizontal. De 2 a 3, isoterma, com a pressão subindo e o volume caindo. De 3 a 4 (P₄), curva até o menor volume. De 4 a 1, curva descendente. Há 5 divisões da grade entre V₁ e V₂ e 5 entre P₁ e P₄.')],
    subItems: [
      { letter: 'a', prompt: 'Considere o ciclo termodinâmico representado para um gás ideal, em que V₂ = 1,5 V₁ e T₁ = 200 K. Calcule a temperatura T₃.' },
      { letter: 'b', prompt: 'A partir do gráfico, estime o módulo do trabalho realizado sobre o gás em um ciclo, em termos apenas de V₁, V₂, P₁ e P₄.' },
    ],
    modelAnswer: [
      'Item a: de 1 a 2, a pressão é constante, então V₁/T₁ = V₂/T₂. Logo, T₂ = 1,5 · 200 = 300 K. De 2 a 3, a transformação é isotérmica, portanto T₃ = T₂ = 300 K.',
      'Item b: o módulo do trabalho no ciclo é a área interna da curva. Cada retângulo da grade vale (V₂ − V₁)/5 · (P₄ − P₁)/5 = (V₂ − V₁)(P₄ − P₁)/25. Contando os retângulos inteiros e compensando os pedaços, a área tem cerca de 19 deles. Logo, W ≈ 19/25 · (P₄ − P₁)(V₂ − V₁) ≈ 0,76(P₄ − P₁)(V₂ − V₁). Como é uma estimativa, valores próximos são aceitáveis.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...fis, id: 'disc_unicamp_2019_fis_q04', topicId: 'fis_ondulatoria', subject: 'Física',
    topic: 'Levitação acústica: ondas estacionárias e energia',
    prompt: 'A levitação acústica consiste no emprego de ondas acústicas para exercer força sobre objetos e com isso mantê-los suspensos no ar, como a formiga representada na figura A, ou movimentá-los de forma controlada. Uma das técnicas utilizadas baseia-se na formação de ondas acústicas estacionárias entre duas placas, como ilustra a figura B, que mostra a amplitude da pressão em função da posição vertical.\n\nSe precisar, use g = 10 m/s².',
    figures: [fig('fis-q04', 'Figura A: foto de uma formiga suspensa no ar entre duas peças metálicas, ao lado de uma régua em centímetros. Figura B: esquema, na mesma escala, das duas placas e da onda de pressão entre elas, que tem três nós. Pela régua, a placa de baixo está em cerca de 0,2 cm e a de cima, em cerca de 3,6 cm. Uma esfera está um pouco abaixo do nó central, a uma distância Δz dele.')],
    subItems: [
      { letter: 'a', prompt: 'As frequências de ressonância acústica entre duas placas, ou num tubo fechado nas duas extremidades, são dadas por fₙ = nv/(2L), sendo L a distância entre as placas, v = 340 m/s a velocidade do som no ar, e n um número inteiro positivo e não nulo que designa o modo. Qual é a frequência do modo ilustrado na figura B?' },
      { letter: 'b', prompt: 'A força acústica aplicada numa pequena esfera aponta sempre na direção z e no sentido do nó de pressão mais próximo. Nas proximidades de cada nó, a força acústica pode ser aproximada por F = −kΔz, sendo k uma constante e Δz = z − z(nó). Ou seja, a força aponta para cima (positiva) quando a esfera está abaixo do nó (Δz negativo), e vice-versa. Se k = 6,0 × 10⁻² N/m e uma esfera de massa m = 1,5 × 10⁻⁶ kg é solta a partir do repouso na posição de um nó, qual será a menor distância percorrida pela esfera até que ela volte a ficar instantaneamente em repouso? Despreze o atrito viscoso da esfera com o ar.' },
    ],
    modelAnswer: [
      'Item a: a onda tem três nós de pressão entre as placas, o que corresponde a três meios comprimentos de onda: n = 3. Pela régua, L ≈ 3,4 cm = 3,4 × 10⁻² m. Então f₃ = 3 · 340/(2 · 3,4 × 10⁻²) = 1,5 × 10⁴ Hz, ou 15 kHz.',
      'Item b: a força acústica age como a de uma mola. A esfera cai do nó, em repouso, e para de novo após descer d. Como a energia cinética é zero nos dois pontos, a energia potencial gravitacional perdida vira elástica: mgd = kd²/2. Logo, d = 2mg/k = 2 · 1,5 × 10⁻⁶ · 10/(6,0 × 10⁻²) = 5 × 10⁻⁴ m = 0,5 mm. Cuidado: igualar mg = kd daria o ponto de equilíbrio, na metade do caminho.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...fis, id: 'disc_unicamp_2019_fis_q05', topicId: 'fis_circuitos', subject: 'Física',
    topic: 'Capacitor em carga: tensão e leis de Kirchhoff',
    prompt: 'Capacitores são componentes de circuitos elétricos que têm a função de armazenar carga. O tempo necessário para carregar ou descarregar um capacitor depende da sua capacitância C, bem como das características dos outros componentes a que ele está ligado no circuito. É a relativa demora na descarga dos capacitores que faz com que o desligamento de certos eletrodomésticos não seja instantâneo. O circuito da figura A apresenta um capacitor de capacitância C = 20 μC/V = 20 μF ligado a dois resistores de resistências R_A = 40 kΩ e R_B = 60 kΩ, e a uma bateria de força eletromotriz ε = 12 V. A chave S é ligada no instante t = 0 e o gráfico da figura B mostra a carga q(t) no capacitor em função do tempo.',
    figures: [
      fig('fis-q05', 'Figura A: bateria ε e chave S em série com o resistor R_A, percorrido pela corrente i_A. Depois de R_A, o circuito se divide em dois ramos em paralelo: o resistor R_B, com corrente i_B, e o capacitor C, com corrente i_C.'),
      fig('fis-q05b', 'Figura B: carga no capacitor, em 10⁻⁶ C, por tempo, em s. A curva parte de zero e cresce cada vez mais devagar: cerca de 50 em 0,2 s, 80 em 0,4 s, 103 em 0,6 s e 125 em 1,0 s.'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Qual é a diferença de potencial no capacitor em t = 0,2 s?' },
      { letter: 'b', prompt: 'Num outro instante, a corrente no capacitor é i_C = 150 μA. Quanto vale a corrente i_B no resistor R_B nesse instante?' },
    ],
    modelAnswer: [
      'Item a: pelo gráfico, em t = 0,2 s a carga é q ≈ 50 × 10⁻⁶ C. Como C = q/U, U = q/C = 50 × 10⁻⁶/(20 × 10⁻⁶) = 2,5 V.',
      'Item b: no nó, i_A = i_B + i_C. Na malha da bateria com os dois resistores, ε = R_A·i_A + R_B·i_B = R_A(i_B + i_C) + R_B·i_B. Então 12 = 40 × 10³ · 150 × 10⁻⁶ + (40 + 60) × 10³ · i_B, ou seja, 12 = 6 + 10⁵ · i_B. Logo, i_B = 6 × 10⁻⁵ A = 60 μA.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...fis, id: 'disc_unicamp_2019_fis_q06', topicId: 'fis_optica_geometrica', subject: 'Física',
    topic: 'Corpo negro e dispersão no prisma',
    prompt: 'Todos os corpos emitem radiação, e quanto maior a temperatura do corpo, maior a potência por ele radiada. Idealmente, os corpos que têm a capacidade de absorver toda a radiação que recebem são também os melhores emissores de radiação. Esses corpos são chamados de corpos negros e apresentam espectros de emissão de radiação que dependem somente de suas temperaturas.\n\n[Figura B, descrita] Um prisma de vidro, visto de lado, é um triângulo apoiado na base. Um feixe luminoso vem do ar, da esquerda e um pouco de baixo, e atinge a face esquerda do prisma, inclinado em relação à normal. Na prova comentada, essa figura só aparece já respondida; por isso, faça o desenho no papel.',
    figures: [fig('fis-q06', 'Figura A: emitância relativa, de 0 a 1,0, por comprimento de onda λ, de 0 a 1500 nm. A curva sobe rápido a partir de cerca de 150 nm, atinge o máximo de 1,0 em 500 nm e desce devagar até cerca de 0,14 em 1500 nm.')],
    subItems: [
      { letter: 'a', prompt: 'O comprimento de onda de máxima radiação relaciona-se com a temperatura do corpo da seguinte forma: λmax = b/T, sendo b = 3 × 10⁻³ m·K. O Sol tem um espectro de emissão similar ao espectro do corpo negro mostrado na figura A. Os valores de emitância estão divididos pelo valor máximo; já a escala de comprimentos de onda está em nanômetros (1,0 nm = 1,0 × 10⁻⁹ m). Quanto vale a temperatura do corpo negro?' },
      { letter: 'b', prompt: 'A separação da radiação luminosa nos diferentes comprimentos de onda é usualmente feita pelo emprego de uma grade de difração ou de um prisma. Quando um feixe luminoso incide numa das faces de um prisma, parte dele é refletida, e outra parte é refratada. Considere que o feixe luminoso, composto das cores azul e vermelha, incide na face do prisma conforme a figura B. Trace os raios refletidos e os raios refratados na primeira face do prisma, lembrando que o índice de refração depende do comprimento de onda.' },
    ],
    modelAnswer: [
      'Item a: o máximo da curva está em λmax = 500 nm = 5 × 10⁻⁷ m. Então T = b/λmax = 3 × 10⁻³/(5 × 10⁻⁷) = 6 000 K.',
      'Item b: desenhe a normal à face no ponto de incidência. Reflexão: o ângulo de reflexão é igual ao de incidência para as duas cores, então azul e vermelho saem juntos, em um único feixe, do outro lado da normal. Refração: ao entrar no vidro, os dois raios se aproximam da normal. O índice de refração do vidro é maior para o azul, que se desvia mais: o raio azul fica mais perto da normal que o vermelho.',
    ],
    suggestedMinutes: 13,
  },
  // Química
  {
    ...qui, id: 'disc_unicamp_2019_qui_q01', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Esmalte dos dentes: pH bucal, Kps e fluoreto',
    prompt: 'A fermentação de alimentos ricos em açúcares é um processo prejudicial à saúde bucal, pois promove um ataque químico ao esmalte dos dentes. A parte inorgânica dos dentes é formada por uma substância chamada hidroxiapatita, que, em um ambiente bucal saudável, apresenta baixa solubilidade. Essa solubilidade pode ser equacionada da seguinte forma:\n\nCa₅(PO₄)₃OH(s) + aq ⇌ 5 Ca²⁺(aq) + 3 PO₄³⁻(aq) + OH⁻(aq); Kps = 1,8 × 10⁻⁵⁸',
    figures: [fig('qui-q01', 'Gráfico do pH bucal por tempo após a ingestão do alimento, de 0 a 40 minutos, com três curvas que partem de cerca de 6,8. Curva x: cai a 4,8 e volta a 7 em 25 min. Curva y: cai a 4,3 e volta a 7 em cerca de 35 min. Curva z: cai a 3,6 e só volta a 7 em 40 min.')],
    subItems: [
      { letter: 'a', prompt: 'Algumas características da saliva se alteram na presença de alimentos. Considerando que o prejuízo aos dentes causado pela ingestão de diferentes fontes de açúcar obedece à ordem cana > frutas > mel, associe cada curva (x, y e z) a um dos alimentos (cana, frutas e mel) e explique em que se baseou a sua escolha.' },
      { letter: 'b', prompt: 'O uso de água fluoretada e de produtos com flúor é recomendado para a saúde bucal. Explique a vantagem do uso do fluoreto levando em conta a equação informada acima e a equação de dissolução da fluoroapatita abaixo; indique também possíveis correlações entre essas equações.\n\nCa₅(PO₄)₃F(s) + aq ⇌ 5 Ca²⁺(aq) + 3 PO₄³⁻(aq) + F⁻(aq); Kps = 8 × 10⁻⁶⁰' },
    ],
    modelAnswer: [
      'Item a: x é o mel, y são as frutas e z é a cana. A fermentação do açúcar produz ácidos. O H⁺ consome o OH⁻ e desloca o equilíbrio para a direita, dissolvendo a hidroxiapatita. Quanto menor o pH e mais tempo ele fica baixo, maior o prejuízo. A curva z tem o menor pH (cerca de 3,6) e demora mais a se recuperar; a x tem a menor queda e a recuperação mais rápida; a y é intermediária.',
      'Item b: as duas equações liberam os mesmos íons, Ca²⁺ e PO₄³⁻. Quando a hidroxiapatita se dissolve, esses íons podem se juntar ao F⁻ e formar fluoroapatita, no sentido inverso da segunda equação. O Kps dela é menor (8 × 10⁻⁶⁰ contra 1,8 × 10⁻⁵⁸), e, como as duas liberam o mesmo número de íons, ela é menos solúvel. O esmalte fica recoberto por um material mais resistente à dissolução.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...qui, id: 'disc_unicamp_2019_qui_q02', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Mortadela com menos sódio: análise de dados',
    prompt: 'A pesquisa em alimentos está sempre à procura de novos produtos, ou novas formulações para antigos produtos, tanto para melhorar sua qualidade quanto para ampliar as opções do consumidor. Um estudo recente, realizado pela Faculdade de Engenharia de Alimentos da UNICAMP, avaliou a preparação de mortadela com diferentes formulações (F). Alguns resultados desse trabalho são apresentados abaixo.\n\nContagem total de bactérias (UFC/g):\n- F1 — 15 dias: menos de 10; 30 dias: 1,3 × 10²; 60 dias: 7,2 × 10⁴.\n- F2 — 15 dias: menos de 10; 30 dias: 3,5 × 10²; 60 dias: 5,6 × 10⁵.\n- F3 — 15 dias: 4,5 × 10²; 30 dias: 3,0 × 10²; 60 dias: 3,1 × 10⁶.\n\nDados:\nF1: 2% de NaCl; controle.\nF2: 1% de NaCl, 0,5% de KCl e 0,5% de CaCl₂.\nF3: 1% de NaCl.\nUFC: unidades formadoras de colônias (tomar como sinônimo de quantidade de microrganismos).',
    subItems: [
      { letter: 'a', prompt: 'Considerando os resultados apresentados e seus conhecimentos, cite e comente dois objetivos possíveis desse estudo com relação ao NaCl.' },
      { letter: 'b', prompt: 'Indique uma conclusão que se pode extrair desse estudo. Escolha e compare duas formulações para justificar sua resposta.' },
    ],
    modelAnswer: [
      'Item a: 1) testar se é possível reduzir o NaCl à metade (F3 em relação a F1) sem perder a conservação do alimento, já que o excesso de sódio está ligado à hipertensão. 2) Testar se parte do NaCl pode ser trocada por sais sem sódio, KCl e CaCl₂ (F2 em relação a F1), mantendo o teor total de sais em 2%.',
      'Item b: conclusão: reduzir o NaCl à metade piora a conservação. Comparando F1 e F3 aos 60 dias, a contagem passa de 7,2 × 10⁴ para 3,1 × 10⁶ UFC/g, cerca de 43 vezes maior. Outra resposta possível: a troca parcial por KCl e CaCl₂ também não conserva tão bem. Em F2, a contagem aos 60 dias é 5,6 × 10⁵, quase 8 vezes a de F1, embora menor que a de F3.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...qui, id: 'disc_unicamp_2019_qui_q03', topicId: 'qui_organica_reacoes', subject: 'Química',
    topic: 'Bioplástico PLA: condensação e decomposição',
    prompt: 'O bioplástico PLA (poliácido lático) é obtido pela polimerização do ácido lático (C₃H₆O₃), um insumo que geralmente se origina da fermentação de açúcares provenientes do milho ou da cana-de-açúcar. Esse bioplástico é fabricado em larga escala em plantas industriais que funcionam à base de óleo cru, carvão ou gás natural. O PLA já é hoje uma realidade comercial, logo é importante que ele seja claramente identificado na embalagem para facilitar a sua distinção entre outros plásticos. Ao ser descartado em ambientes com muito oxigênio e na presença de microrganismos, esse bioplástico é rapidamente oxidado a gás carbônico e água. Contudo, em ambientes com pouco oxigênio, como aterros sanitários, o PLA se decompõe muito lentamente ao reagir com a umidade, formando gás carbônico e metano.',
    subItems: [
      { letter: 'a', prompt: 'Levando em conta as informações do texto, cite e comente uma desvantagem da produção do PLA e escreva a equação química para a formação do dímero desse ácido, sabendo que ele é obtido por uma condensação (com a liberação de água).' },
      { letter: 'b', prompt: 'Levando em conta as informações do texto, cite e comente uma desvantagem do pós-consumo do PLA e escreva a equação química para uma das formas de decomposição do dímero do ácido lático.' },
    ],
    modelAnswer: [
      'Item a: as fábricas usam óleo cru, carvão ou gás natural. São fontes não renováveis, e sua queima libera CO₂, o que reduz a vantagem ambiental do bioplástico. Também vale o uso de terras e alimentos (milho e cana) como matéria-prima. Dímero: 2 C₃H₆O₃ → C₆H₁₀O₅ + H₂O.',
      'Item b: em aterros, com pouco oxigênio, o PLA se decompõe muito devagar e libera metano, gás de efeito estufa mais intenso que o CO₂. Com pouco oxigênio: C₆H₁₀O₅ + H₂O → 3 CO₂ + 3 CH₄. Com muito oxigênio, a equação seria C₆H₁₀O₅ + 6 O₂ → 6 CO₂ + 5 H₂O. Basta uma das duas.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...qui, id: 'disc_unicamp_2019_qui_q04', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Toxicidade de pesticidas: formulação e princípio ativo',
    prompt: 'Em um estudo recente, que avaliou a toxicidade em células humanas de pesticidas eficazes no combate a pragas, comenta-se: “pesticidas são usados no mundo todo como misturas denominadas formulações. Essas misturas contêm adjuvantes, frequentemente mantidos como confidenciais e chamados de inertes pela indústria produtora. As formulações também incluem um princípio ativo, que é frequentemente testado sozinho.” A figura a seguir mostra parte dos resultados obtidos no referido estudo.\n(Adaptado de BioMed Research International 2014, 1-8.)',
    figures: [fig('qui-q04', 'Três gráficos da porcentagem de células vivas por concentração do princípio ativo, em ppm, em escala logarítmica. Linha cheia: formulação; linha tracejada: princípio ativo puro. Pesticida A: com a formulação, as células vivas chegam a zero perto de 100 ppm; com o princípio ativo puro, só caem acima de 1.000 ppm. Pesticida B: a formulação leva a zero acima de 1.000 ppm; o princípio ativo puro ainda deixa mais de 75% vivas na maior concentração. Pesticida C: a formulação leva a zero perto de 10 ppm; o princípio ativo puro, perto de 10.000 ppm.')],
    subItems: [
      { letter: 'a', prompt: 'Considerando as informações dadas, indique em qual condição experimental as células humanas foram mais afetadas. Justifique sua resposta com base nos gráficos.' },
      { letter: 'b', prompt: 'O parágrafo 11 do artigo 3º do PL Nº 6.299, de 2002 (conhecido como “Lei do Veneno”), estabelece: “As condições a serem observadas para a autorização de uso de pesticidas de controle ambiental e afins deverão considerar os limites máximos de resíduos estabelecidos nas monografias de ingrediente ativo publicadas pelo órgão federal de saúde.” Pensando na saúde humana, que recomendação técnica você daria a um deputado que fosse votar essa lei, especificamente para esse parágrafo? Justifique levando em conta as informações dos gráficos e do enunciado.' },
    ],
    modelAnswer: [
      'Item a: as células foram mais afetadas pelas formulações: nos três gráficos, a linha cheia cai em concentrações bem menores que a tracejada. O caso mais grave é a formulação do pesticida C, que mata todas as células já perto de 10 ppm, enquanto o princípio ativo puro só faz isso perto de 10 000 ppm.',
      'Item b: recomendaria que os limites se baseassem em testes com a formulação completa, e não apenas com o ingrediente ativo. O texto da lei considera só o ingrediente ativo, mas os gráficos mostram que a mistura vendida é muito mais tóxica. Os adjuvantes chamados de “inertes”, portanto, aumentam a toxicidade. A composição deles também deveria ser informada aos órgãos de saúde.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...qui, id: 'disc_unicamp_2019_qui_q05', topicId: 'qui_termoquimica', subject: 'Química',
    topic: 'Abacate: valor energético e saponificação',
    prompt: 'O abacateiro é originário do México e da América Central, sendo uma das plantas mais produtivas por unidade de área de cultivo. Nas diferentes variedades encontradas no Brasil, os frutos têm composição bem variada. Os dados abaixo mostram alguns atributos dos frutos de duas diferentes espécies (informações relativas a 100 g de polpa). A energia informada, popularmente conhecida como conteúdo (valor) energético, corresponde à energia de metabolismo dos ingredientes presentes na polpa do abacate.\n\n- Avocado — proteínas: 1,1 g; lipídios: 10,2 g; carboidratos: 8,9 g; energia: 544 kJ.\n- Guatemala — proteínas: 1,8 g; lipídios: 7,4 g; carboidratos: 7,3 g; energia: 412 kJ.\n\n(Adaptado de Ciência e Tecnologia de Alimentos, Campinas, v. 32, n. 2, p. 274-280, abr.-jun., 2012.)\n\nA figura traz as estruturas químicas dos componentes do abacate.',
    figures: [fig('qui-q05', 'Três estruturas. À esquerda, cadeia com ligações C(=O)–NH repetidas e grupos R. No centro, molécula com três carbonos, cada um ligado a um grupo O–C(=O)–R. À direita, anéis com oxigênio e grupos OH e CH₂OH, unidos por átomos de oxigênio.')],
    subItems: [
      { letter: 'a', prompt: 'Levando em conta a tabela, calcule os valores de energias associadas a carboidratos e a lipídios em kJ por grama, considerando que as energias correspondentes a proteínas e a carboidratos são aproximadamente iguais. Apresente seus cálculos.' },
      { letter: 'b', prompt: 'Uma antiga receita de sabão de abacate propõe, entre outros ingredientes e procedimentos, o aquecimento da polpa da fruta na presença de soda cáustica (NaOH). Levando em conta as informações dadas, escolha um dos componentes presentes no abacate que leve à formação do produto desejado e escreva a equação química correspondente, empregando a estrutura química apropriada.' },
    ],
    modelAnswer: [
      'Item a: seja x a energia por grama de carboidratos e de proteínas, e y a de lipídios. Avocado: (1,1 + 8,9)x + 10,2y = 544, ou 10x + 10,2y = 544. Guatemala: (1,8 + 7,3)x + 7,4y = 412, ou 9,1x + 7,4y = 412. Da primeira, x = 54,4 − 1,02y. Na segunda: 495,04 − 9,282y + 7,4y = 412, então 1,882y = 83,04 e y ≈ 44,1 kJ/g (lipídios). Logo, x ≈ 9,4 kJ/g (carboidratos).',
      'Item b: o componente é o lipídio, um triglicerídeo (estrutura do centro). A base forte quebra as três ligações éster e forma glicerol e sabão, que é o sal de sódio dos ácidos graxos: CH₂(OCOR)–CH(OCOR)–CH₂(OCOR) + 3 NaOH → CH₂(OH)–CH(OH)–CH₂(OH) + 3 R–COO⁻Na⁺. É a reação de saponificação.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...qui, id: 'disc_unicamp_2019_qui_q06', topicId: 'qui_eletroquimica', subject: 'Química',
    topic: 'Eletrólise da água do mar: anodo seletivo',
    prompt: 'A reação de evolução de oxigênio (REO) e a reação de evolução de cloro (REC) são dois processos eletroquímicos de alta relevância na decomposição da água para a conversão da energia solar e na produção de insumos químicos, respectivamente. Realizar esses dois processos separadamente é um grande desafio quando se trata do uso de água do mar.\n\nAssim começa o resumo de um estudo recente, em que pesquisadores investigaram a construção de um eletrodo para a eletrólise da água do mar em baixo valor de pH. Sabe-se que, nas condições avaliadas, o IrOₓ promove as duas reações (REO e REC) e é permeável a todas as espécies presentes na água do mar, ao passo que o MnOₓ não promove nenhuma das duas reações e é impermeável aos íons cloreto.\n(Adaptado de The Journal of the American Chemical Society, v. 140, p. 10270-10281, 2018.)\n\n[Figura do anodo, descrita] Sobre uma base de carbono vítreo há duas camadas de óxido: a camada 1, interna, em contato com o carbono; e a camada 2, externa, que cobre a primeira e fica em contato com a água do mar. Ao lado, há espaços para o(s) reagente(s) e o(s) produto(s) da semirreação. Na prova comentada, essa figura só aparece já respondida.',
    subItems: [
      { letter: 'a', prompt: 'Do ponto de vista químico, por que utilizar a água do mar seria um desafio? E por que vencer esse desafio seria útil à sociedade?' },
      { letter: 'b', prompt: 'Os pesquisadores foram bem sucedidos no objetivo experimental ao empregar os dois óxidos na construção do anodo para a eletrólise da água do mar. Indique qual óxido forma a camada 1 (interna) e qual forma a camada 2 (externa) e escreva a equação da semirreação que ocorre no anodo. Use somente as opções: IrOₓ, MnOₓ, H₂O, H⁺, H₂, Cl₂, Cl⁻, e⁻, O₂.' },
    ],
    modelAnswer: [
      'Item a: a água do mar tem alta concentração de íons Cl⁻. No anodo, eles se oxidam a Cl₂ junto com a oxidação da água a O₂, e as duas reações acontecem ao mesmo tempo. O desafio é fazer uma sem a outra. Vencê-lo permitiria produzir hidrogênio, um combustível limpo, com uma água muito abundante e sem gerar gás cloro, que é tóxico; em outra montagem, permitiria obter Cl₂ puro para a indústria.',
      'Item b: camada 1 (interna): IrOₓ; camada 2 (externa): MnOₓ. O MnOₓ barra os íons Cl⁻, mas deixa a água passar. A água chega ao IrOₓ, que promove a oxidação, e só se forma oxigênio: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻.',
    ],
    suggestedMinutes: 14,
  },
];

// Fuvest 2023 a 2026, 2º dia: as 23 questões de Matemática, Geografia e
// História que faltavam. Os arquivos de cada ano guardam o caderno de Direito,
// que tem só 4 por matéria; a prova completa tem 6. Ficam aqui, e não naqueles
// arquivos, porque o teste de lá confere exatamente o caderno de Direito.
//
// As imagens de satélite de Balneário Camboriú (2024) e da Faixa de Gaza
// (2026) e as fotos de Marc Riboud (2024) não são reproduzidas: o colchete
// descreve o que os itens usam.
import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const PDF: Record<number, string> = {
  2023: 'https://www.fuvest.br/wp-content/uploads/fuvest_2023_segunda_fase_dia_2.pdf',
  2024: 'https://www.fuvest.br/wp-content/uploads/fuvest2024_segunda_fase_prova_2dia.pdf',
  2025: 'https://www.fuvest.br/wp-content/uploads/fuvest2025_prova_2fase_dia2.pdf',
  2026: 'https://www.fuvest.br/wp-content/uploads/fuvest2026-fase2-dia2-prova.pdf',
};
const base = (year: number) => ({ board: 'Fuvest', year, sourceUrl: PDF[year], suggestedMinutes: 15 }) as const;
const fig = (ano: number, nome: string, alt: string) => ({ url: mediaUrl(`/question-media/discursivas/fuvest-${ano}/${nome}.webp`), alt });
const nota = (codigo: string, extra = '') =>
  `Questão ${codigo}. Transcrita do caderno oficial da Fuvest (2ª fase, 2º dia).${extra ? ` ${extra}` : ''} A resposta-modelo é do CRIVO, conferida com as respostas esperadas publicadas pela banca.`;

export const fuvestComplementoDiscursive: DiscursiveQuestion[] = [
  // ── 2023 ──
  {
    ...base(2023), id: 'disc_fuvest_2023_m05', subject: 'Matemática', topicId: 'mat_equacoes',
    topic: 'Escada pela NBR 9077: inequações e otimização',
    prompt: 'Segundo as normas da NBR 9077, uma escada deve ter todos os degraus com a mesma altura e a mesma largura. Além disso, indicando por L a largura de um degrau e por A a sua altura, ambas em centímetros, as seguintes desigualdades devem ser satisfeitas:\n\n63 ≤ 2A + L ≤ 64\n16 ≤ A ≤ 18\n\nNote e adote: a figura é meramente ilustrativa e não representa a escada do enunciado.',
    figures: [fig(2023, 'm05', 'Escada em perspectiva com cinco degraus iguais. No degrau mais baixo, a seta L marca a largura (a profundidade em que se pisa) e a seta A marca a altura.')],
    subItems: [
      { letter: 'a', prompt: 'Se A = 16, quais são os possíveis valores de L?' },
      { letter: 'b', prompt: 'A altura do primeiro andar de um sobrado é 2,52 metros, medido de um pavimento ao outro. O arquiteto projetou a escada para ter o maior comprimento (soma das larguras dos degraus) possível, respeitando as normas citadas. Dessa forma, quantos degraus terá a escada e qual é a altura e largura de cada um?' },
      { letter: 'c', prompt: 'Quais são o maior e o menor valor possível para a tangente do ângulo de inclinação de uma escada construída de acordo com essa norma?' },
    ],
    modelAnswer: [
      'Item a: 63 ≤ 32 + L ≤ 64, logo 31 ≤ L ≤ 32. L pode ser qualquer valor real de 31 cm a 32 cm.',
      'Item b: com n degraus, A = 252/n. De 16 ≤ 252/n ≤ 18 vem 14 ≤ n ≤ 15,75; como n é inteiro, n = 14 ou n = 15. Para o maior comprimento, usa-se a maior largura permitida, L = 64 − 2A.\nn = 14: A = 18, L = 28, comprimento 14 · 28 = 392 cm.\nn = 15: A = 16,8, L = 30,4, comprimento 15 · 30,4 = 456 cm.\nA escada terá 15 degraus, cada um com 16,8 cm de altura e 30,4 cm de largura.',
      'Item c: a tangente da inclinação é A/L. Ela cresce quando A aumenta e L diminui, então os extremos ficam nas pontas das duas faixas.\nMaior valor: A = 18 e L = 63 − 36 = 27, com tangente 18/27 = 2/3.\nMenor valor: A = 16 e L = 64 − 32 = 32, com tangente 16/32 = 1/2.',
    ],
    note: nota('M05'),
  },
  {
    ...base(2023), id: 'disc_fuvest_2023_m06', subject: 'Matemática', topicId: 'mat_complexos_polinomios',
    topic: 'Números complexos: parte real, módulo e circunferência',
    prompt: 'Um número complexo é da forma z = x + yi, onde x, y ∈ ℝ e i² = −1.',
    subItems: [
      { letter: 'a', prompt: 'Determine o valor de b ∈ ℝ para que a parte real do número complexo (2 + bi)/(1 + i) seja igual a zero.' },
      { letter: 'b', prompt: 'Determine a solução da equação |z| − z = 1 + 2i.' },
      { letter: 'c', prompt: 'Determine o valor de a ∈ ℝ, a ≠ 0, para que a equação\n\na·z·z̄ + (1 + i)z + conj[(1 + i)z] + 1 = 0\n\ndescreva uma circunferência no plano cartesiano. (Aqui, z̄ é o conjugado de z, e conj[(1 + i)z] é o conjugado do produto (1 + i)z, que a prova indica com uma barra sobre a expressão.)' },
    ],
    modelAnswer: [
      'Item a: multiplicando pelo conjugado do denominador, (2 + bi)(1 − i)/2 = [(2 + b) + (b − 2)i]/2. A parte real é (2 + b)/2, que se anula para b = −2.',
      'Item b: com z = x + yi, √(x² + y²) − x − yi = 1 + 2i. Parte imaginária: −y = 2, logo y = −2. Parte real: √(x² + 4) = 1 + x. Elevando ao quadrado (com 1 + x ≥ 0), x² + 4 = x² + 2x + 1, logo x = 3/2, que cumpre a condição. Solução: z = 3/2 − 2i. Conferindo: |z| = √(9/4 + 4) = 5/2, e 5/2 − 3/2 + 2i = 1 + 2i.',
      'Item c: z·z̄ = x² + y², e um número somado ao seu conjugado dá o dobro da parte real. Como (1 + i)(x + yi) tem parte real x − y, a equação vira a(x² + y²) + 2x − 2y + 1 = 0.\nDividindo por a e completando quadrados: (x + 1/a)² + (y − 1/a)² = 2/a² − 1/a = (2 − a)/a².\nÉ circunferência quando o segundo membro é positivo: 2 − a > 0. Portanto, a < 2, com a ≠ 0.',
    ],
    note: nota('M06', 'A prova pede "o valor" de a no item (c), mas a resposta é um intervalo de valores.'),
  },
  {
    ...base(2023), id: 'disc_fuvest_2023_g05', subject: 'Geografia', topicId: 'geo_geopolitica_regional',
    topic: 'Geopolítica do gás natural: Rússia e gasodutos europeus',
    prompt: '"Em diversos países da Europa o preço do gás aumentou mais de 50%. Energia fóssil considerada abundante e menos prejudicial ao ambiente do que o petróleo ou o carvão, o gás natural continua a ser um recurso essencial no quadro energético europeu e no centro das questões estratégicas entre os países produtores e os países consumidores."\n\nMagazine Carto, agosto de 2022. Adaptado.\n\nA reportagem refere-se ao período de 2021-2022, em que questões geopolíticas envolvendo a Rússia, maior produtora de gás natural da Europa, resultaram na elevação do preço desse recurso energético. Com base no texto, na interpretação do mapa e em seus conhecimentos, responda:',
    figures: [fig(2023, 'g05', 'Mapa "Geopolítica do gás natural" da Europa e arredores, com legenda. Rússia, Noruega e Argélia aparecem como principais fornecedores da União Europeia; Finlândia, países bálticos, Polônia, Europa Central, Bulgária e Grécia, entre os dependentes do gás russo em 2020. Linhas azuis são gasodutos: o Nord Stream 1 e o 2 vão da Rússia à Alemanha pelo Mar Báltico; o Blue Stream e o Turkstream cruzam o Mar Negro até a Turquia; outros passam por Belarus e Ucrânia.')],
    subItems: [
      { letter: 'a', prompt: 'Qual evento, envolvendo a Rússia, resultou no aumento do preço do gás natural nos anos 2021-2022?' },
      { letter: 'b', prompt: 'Cite e explique uma consequência positiva para a Rússia relacionada à construção dos gasodutos Nord Stream 1 e Nord Stream 2 na região do Mar Báltico.' },
      { letter: 'c', prompt: 'Cite e explique uma consequência negativa para a Rússia relacionada à localização dos gasodutos Blue Stream e Turkstream na região do Mar Negro.' },
    ],
    modelAnswer: [
      'Item a: a escalada do conflito entre Rússia e Ucrânia, que culminou na invasão russa do território ucraniano em fevereiro de 2022. As tensões, as sanções e o corte no fornecimento elevaram o preço.',
      'Item b: acesso direto ao seu principal mercado. Pelo fundo do Báltico, o gás chegaria da Rússia à Alemanha sem atravessar Ucrânia, Belarus ou Polônia. Isso evita taxas de trânsito e o risco de interrupção em áreas de conflito, e amplia o poder de barganha russo sobre os compradores europeus.',
      'Item c: exposição a uma área instável e dependência de outros países. Os dutos cruzam o Mar Negro, perto da Crimeia e da zona de guerra com a Ucrânia, e chegam à Turquia, integrante da OTAN. A Rússia precisa negociar a passagem e manter controle militar sobre a região, com custo e risco maiores para o escoamento do gás.',
    ],
    note: nota('G05', 'A legenda do mapa, que na prova fica ao lado, foi colocada abaixo dele.'),
  },
  {
    ...base(2023), id: 'disc_fuvest_2023_g06', subject: 'Geografia', topicId: 'geo_climatologia_socioambiental',
    topic: 'Corrente do Golfo: navegação e clima da Europa',
    prompt: '"Em 4 de março de 1513, o espanhol Juan Ponce de León saiu da ilha de Porto Rico com três navios e cerca de 200 homens para explorar o Norte. No dia 2 de abril, quase um mês mais tarde, ele conquistou um novo território: a Flórida. Ficou lá por cinco dias e depois recomeçou a expedição, agora indo na direção Sul. Mas dessa vez o movimento foi diferente. Havia uma corrente nas águas do mar tão forte que, mesmo com vento a favor, os navios eram empurrados para trás – o San Cristóbal, o menor dos três, chegou a se perder dos outros por dois dias.\n\nPonce de León e seus marinheiros não sabiam, mas estavam bem no meio da Corrente Marítima do Golfo – que é especialmente forte entre a Flórida e as Bahamas, onde eles estavam. Com o tempo, os navegadores espanhóis aprenderam a usar aquilo a seu favor: a corrente dava um belo empurrão na volta das expedições, permitindo retornar à Europa mais depressa."\n\nDisponível em https://super.abril.com.br/sociedade/. Adaptado.\n\nBaseado no texto e em seus conhecimentos, responda:',
    subItems: [
      { letter: 'a', prompt: 'Tendo Flórida e Europa como referência, indique para qual sentido a corrente marítima do Golfo levava os navios.' },
      { letter: 'b', prompt: 'Indique duas razões por que essa corrente oceânica, em seu local de origem, é quente na superfície.' },
      { letter: 'c', prompt: 'Cite e explique um efeito dessa corrente oceânica sobre o clima da Europa Setentrional.' },
    ],
    modelAnswer: [
      'Item a: para nordeste (da Flórida em direção à Europa).',
      'Item b: (1) ela se forma na região do Golfo do México, em baixas latitudes, onde a insolação é intensa o ano inteiro; (2) recebe águas já aquecidas, que as correntes equatoriais, movidas pelos ventos alísios, acumulam no Caribe e no Golfo. Também vale citar as áreas rasas do Golfo, que se aquecem com mais facilidade.',
      'Item c: ameniza os invernos. O prolongamento da corrente leva águas quentes às altas latitudes; elas cedem calor e umidade ao ar, e os ventos de oeste levam esse ar ao continente. Por isso o litoral do norte da Europa tem invernos menos frios, menor amplitude térmica e mais chuva do que outras áreas na mesma latitude, como o nordeste do Canadá.',
    ],
    note: nota('G06'),
  },
  {
    ...base(2023), id: 'disc_fuvest_2023_h05', subject: 'História', topicId: 'his_idade_antiga',
    topic: 'Biblioteca de Alexandria: helenismo e memória',
    prompt: '"A Biblioteca de Alexandria cria um espaço abstrato do qual sábios de origens diversas vão poder apropriar-se. Esse espaço é o do helenismo, horizonte comum de textos, crenças, modelos intelectuais e tradições, que dependem, doravante, de tarefas coletivas – arquivar, editar, comentar, elaborar mapas, escrever a história, recensear. Poder-se-ia dizer que uma das chaves da cultura alexandrina é a relação paradoxal que ela mantém com a memória. A ausência de uma tradição e de uma memória locais explica talvez como a biblioteca, esse lugar de memória artificial, criado por uma política voluntarista, terá podido atrair e reter gregos de todas as origens."\n\nJACOB, Christian. "Ler para escrever: navegações alexandrinas". In: BARATIN, Marc e JACOB, Christian. O poder das bibliotecas. Rio de Janeiro: Ed. UERJ, 2000, p. 53-54. Adaptado.\n\nCom base na leitura do texto, responda às questões:',
    subItems: [
      { letter: 'a', prompt: 'O que foi o helenismo?' },
      { letter: 'b', prompt: 'Cite dois exemplos que indicam a relação entre a cultura alexandrina e a memória.' },
      { letter: 'c', prompt: 'Indique dois elementos que tornaram possível aos pensadores humanistas (séculos XIV-XVI) se apropriarem do patrimônio cultural clássico.' },
    ],
    modelAnswer: [
      'Item a: foi a cultura resultante da difusão da cultura grega e de sua fusão com elementos orientais (egípcios, persas, mesopotâmicos), a partir das conquistas de Alexandre, o Grande, no século IV a.C., nos reinos que se formaram com a divisão do seu império.',
      'Item b: (1) a própria criação da Biblioteca, "lugar de memória artificial", que reunia e arquivava textos de várias origens; (2) o trabalho dos sábios de editar e comentar esses textos, escrever a história e elaborar mapas, isto é, registrar e fixar o saber para transmiti-lo.',
      'Item c: (1) a preservação e a cópia de manuscritos antigos, em mosteiros medievais e também em Bizâncio e no mundo islâmico; (2) a tradução dessas obras, sobretudo para o latim, e sua circulação, ampliada pela imprensa a partir do século XV. Também se aceita a vinda de eruditos bizantinos à Itália ou o mecenato, que financiou a busca e o estudo dos textos.',
    ],
    note: nota('H05'),
  },
  {
    ...base(2023), id: 'disc_fuvest_2023_h06', subject: 'História', topicId: 'his_brasil_imperio',
    topic: 'Ferrovias da Província de São Paulo e café',
    prompt: 'Observe a Carta das Estradas de Ferro da Província de S. Paulo.\n\nBARDI, Pietro Maria. Coleção Arte e Cultura. Vol. VI. São Paulo: Banco Sudameris, 1983. p. 59.\n\nCom base na leitura da Carta das Estradas de Ferro da Província de São Paulo (ca. 1880), responda:',
    figures: [fig(2023, 'h06', 'Carta das Estradas de Ferro da Província de S. Paulo. De Santos, no litoral, uma linha sobe a serra por Cubatão e chega a São Paulo e Jundiaí. De Jundiaí, a Paulista segue por Campinas até o interior (Limeira, Rio Claro, Pirassununga). De Campinas parte a Mogiana, para Mogi Mirim e Casa Branca. A Ituana vai a Itu e Piracicaba; a Sorocabana, de São Paulo a Sorocaba e Ipanema; a São Paulo e Rio de Janeiro, pelo Vale do Paraíba até Cachoeira. Os números dão a distância em quilômetros até a capital: Santos está a 79.')],
    subItems: [
      { letter: 'a', prompt: 'Que atividade econômica subsidia a configuração da rede ferroviária na província de S. Paulo?' },
      { letter: 'b', prompt: 'Indique dois elementos que atestam a importância da cidade de Santos nessa rede de transporte.' },
      { letter: 'c', prompt: 'Relacione o traçado das ferrovias com as dinâmicas econômicas e sociais da província paulista no século XIX.' },
    ],
    modelAnswer: [
      'Item a: a cafeicultura, voltada para a exportação.',
      'Item b: (1) Santos era o porto por onde o café saía para o exterior, e para lá se dirigia a carga reunida pelas linhas do interior; (2) era também a porta de entrada de produtos importados e de imigrantes, que subiam a serra de trem até São Paulo e as fazendas. No mapa, é o único ponto de contato da rede com o mar.',
      'Item c: o traçado acompanha a expansão do café. Uma linha percorre o Vale do Paraíba, área cafeeira mais antiga; outras avançam de Jundiaí e Campinas para o interior, seguindo as lavouras do Oeste Paulista, e convergem para Santos. Parte dessas companhias nasceu do capital dos próprios cafeicultores, enquanto a ligação Santos–Jundiaí ficou com capital inglês. No plano social, as ferrovias acompanham a crise da escravidão e a transição para o trabalho livre: transportaram imigrantes europeus para as fazendas, onde viveram a parceria e o colonato, e estimularam o crescimento de cidades como Campinas e São Paulo.',
    ],
    note: nota('H06'),
  },

  // ── 2024 ──
  {
    ...base(2024), id: 'disc_fuvest_2024_m05', subject: 'Matemática', topicId: 'mat_geometria_espacial',
    topic: 'Sólidos de revolução gerados por um triângulo',
    prompt: 'A figura a seguir esboça, no plano cartesiano, a região hachurada delimitada pelo eixo Ox, pelo eixo Oy e pela reta x + y = 4.',
    figures: [fig(2024, 'm05', 'Plano cartesiano com a reta decrescente x + y = 4. A região hachurada é o triângulo retângulo do primeiro quadrante formado pela reta e pelos dois eixos, com o ângulo reto na origem.')],
    subItems: [
      { letter: 'a', prompt: 'Calcule a área da região determinada pela intersecção do plano Oxy com o sólido de revolução gerado pela rotação da região hachurada quando gira em torno do eixo Oy.' },
      { letter: 'b', prompt: 'Calcule o volume do sólido de revolução gerado pela rotação da região hachurada quando gira em torno da reta vertical x = 4.' },
      { letter: 'c', prompt: 'Calcule o volume do sólido de revolução gerado pela rotação da região hachurada quando gira em torno da reta x + y = 4.' },
    ],
    modelAnswer: [
      'Item a: o sólido é um cone de raio 4 e altura 4. O plano Oxy contém o eixo do cone, então a intersecção é a seção meridiana: um triângulo de base 8 e altura 4. Área = 8 · 4/2 = 16.',
      'Item b: o quadrado de lado 4 girando em torno de x = 4 gera um cilindro de raio 4 e altura 4, de volume 64π. A parte do quadrado que não é hachurada, junto do eixo de rotação, gera um cone de raio 4 (no topo) e altura 4, de volume 64π/3. O sólido pedido é a diferença: 64π − 64π/3 = 128π/3.',
      'Item c: o eixo de rotação é a hipotenusa, de comprimento 4√2. A distância da origem à reta é 4/√2 = 2√2, que é o raio. O pé dessa altura divide a hipotenusa ao meio, e o sólido são dois cones de raio 2√2 e altura 2√2 unidos pela base. V = 2 · (1/3) · π · (2√2)² · 2√2 = 32√2π/3.',
    ],
    note: nota('M05'),
  },
  {
    ...base(2024), id: 'disc_fuvest_2024_m06', subject: 'Matemática', topicId: 'mat_funcoes',
    topic: 'Função piso: equações com o maior inteiro',
    prompt: 'Em matemática, define-se o piso de um número real x como sendo o maior número inteiro menor ou igual a x. O símbolo para o piso de x é ⌊x⌋. Por exemplo: ⌊0,8⌋ = 0; ⌊1,2⌋ = 1; ⌊10⌋ = 10; ⌊−3,4⌋ = −4.',
    subItems: [
      { letter: 'a', prompt: 'Determine x tal que x⌊x⌋ = 10.' },
      { letter: 'b', prompt: 'Determine todas as soluções reais da equação ⌊2x⌋ + ⌊x⌋ = 7.' },
      { letter: 'c', prompt: 'Determine todas as soluções reais da equação ⌊x²⌋ − 4⌊x⌋ + 3 = 0.' },
    ],
    modelAnswer: [
      'Item a: seja n = ⌊x⌋, com n ≤ x < n + 1. Para n positivo, n² ≤ nx < n(n + 1); com n = 3, o produto vai de 9 a 12 e pode valer 10. Logo 3x = 10 e x = 10/3, que tem piso 3. Não há solução negativa: n = −3 daria x = −10/3, que tem piso −4; n = −4 daria x = −5/2, que tem piso −3; os demais inteiros também falham.',
      'Item b: escreva x = n + r, com n inteiro e 0 ≤ r < 1.\nSe 0 ≤ r < 1/2, ⌊2x⌋ = 2n e 3n = 7, impossível.\nSe 1/2 ≤ r < 1, ⌊2x⌋ = 2n + 1 e 3n + 1 = 7, logo n = 2.\nSolução: 5/2 ≤ x < 3.',
      'Item c: seja n = ⌊x⌋; então ⌊x²⌋ = 4n − 3. Como ⌊x²⌋ ≥ 0, n ≥ 1. E, como x ≥ n > 0, ⌊x²⌋ ≥ n²; assim n² − 4n + 3 ≤ 0, isto é, 1 ≤ n ≤ 3.\nn = 1: ⌊x²⌋ = 1, logo 1 ≤ x < √2.\nn = 2: ⌊x²⌋ = 5, logo √5 ≤ x < √6.\nn = 3: ⌊x²⌋ = 9, logo 3 ≤ x < √10.\nS = [1, √2) ∪ [√5, √6) ∪ [3, √10).',
    ],
    note: nota('M06'),
  },
  {
    ...base(2024), id: 'disc_fuvest_2024_g05', subject: 'Geografia', topicId: 'geo_climatologia_socioambiental',
    topic: 'Nauru: esgotamento do fosfato e gestão de recursos',
    prompt: '"A República de Nauru é um país insular do hemisfério sul, localizado na Oceania, que compreende uma área de 21 quilômetros quadrados, o que faz dele o menor país insular do mundo. A história da importância econômica começou há alguns milhões de anos pelo fato de estar localizada longe de grandes massas continentais, o lugar se tornou um paraíso para as aves marinhas, que não possuíam nenhum predador nativo. Ao nidificarem na região por milhões de anos, depositaram toneladas de excremento (chamado guano) no solo da região. Após a sedimentação desse material, rochas ricas em fósforo se tornaram o principal afloramento no local, sendo o ponto chave da história futura do país. Em 1907, com a descoberta de fosfato, amplamente utilizado na agricultura e na produção de explosivos, Nauru se tornou o 2º país do mundo em renda per capita. No entanto, as reservas se exauriram, as florestas foram dizimadas e o ecossistema costeiro foi totalmente degradado, levando Nauru a ocupar a 76ª posição no ranking atual de PIB per capita."\n\nDisponível em http://www.nauru.gov.nr/.\n\nCom base na descrição dos fatos do texto, responda:',
    subItems: [
      { letter: 'a', prompt: 'Qual o nome do processo descrito?' },
      { letter: 'b', prompt: 'Cite um recurso natural no território brasileiro que sofreu processo análogo ao descrito no texto. Justifique a sua resposta.' },
      { letter: 'c', prompt: 'Cite e explique uma medida que poderia ter sido adotada para mitigar o declínio da economia nauruana.' },
    ],
    modelAnswer: [
      'Item a: superexploração (exploração predatória) de um recurso natural, com esgotamento das reservas e degradação ambiental.',
      'Item b: o manganês da Serra do Navio, no Amapá. A extração em grande escala, voltada à exportação, avançou por décadas até a retirada da empresa, com o esgotamento do minério de alto teor. Ficaram a área degradada, os rejeitos com arsênio e a perda da base econômica local. Também servem o pau-brasil, no período colonial, e o ouro de Serra Pelada (PA), desde que se explique a exploração intensa e o que restou dela.',
      'Item c: diversificar a economia enquanto o fosfato ainda gerava renda. Parte da receita poderia ter ido para um fundo e para atividades como pesca manejada, turismo de baixo impacto e educação, de modo que o fim das reservas não eliminasse a principal fonte de renda. Outra medida aceitável é limitar o ritmo da extração e exigir a recuperação das áreas mineradas, preservando solo e vegetação para outros usos.',
    ],
    note: nota('G05'),
  },
  {
    ...base(2024), id: 'disc_fuvest_2024_g06', subject: 'Geografia', topicId: 'geo_fisica_brasil',
    topic: 'Alargamento da praia em Balneário Camboriú',
    prompt: 'Observe as imagens do litoral do município de Balneário Camboriú-SC e leia o texto a seguir.\n\n[Duas imagens de satélite da mesma enseada, com prédios altos colados à orla. Em abril de 2021, a praia é uma faixa estreita e clara entre a avenida e o mar. Em maio de 2023, a faixa de areia está várias vezes mais larga em toda a curva da enseada; os prédios e o molhe à direita continuam no mesmo lugar.]\n\nEm 2021, foi realizada uma obra na principal faixa costeira de Balneário Camboriú-SC, a Praia Central, com o objetivo de triplicar o espaço disponível a partir de tubos que dragaram a areia do fundo do mar para a costa.\n\nCom base nas imagens, no texto e em seus conhecimentos, responda:',
    subItems: [
      { letter: 'a', prompt: 'Identifique o compartimento geomorfológico onde a intervenção foi realizada.' },
      { letter: 'b', prompt: 'Cite duas consequências da intervenção que sejam favoráveis à economia.' },
      { letter: 'c', prompt: 'Indique e explique uma consequência da intervenção que seja desfavorável ao meio ambiente.' },
    ],
    modelAnswer: [
      'Item a: planície costeira (ou planície litorânea).',
      'Item b: (1) aumento do turismo, com mais movimento em hotéis, restaurantes e no comércio, inclusive o ambulante; (2) valorização dos imóveis da orla, que estimula o mercado imobiliário e a construção civil.',
      'Item c: prejuízo à fauna do fundo marinho e da praia. A dragagem retira e revolve o sedimento em que vivem organismos bentônicos, e o depósito da areia soterra os que habitavam a faixa original; a água turva também reduz a entrada de luz. Outra resposta possível é a erosão: ondas e correntes tendem a retrabalhar a areia colocada artificialmente, o que altera o equilíbrio de sedimentos e pode exigir novas dragagens.',
    ],
    note: nota('G06', 'As imagens de satélite não foram reproduzidas: estão descritas no enunciado e podem ser vistas no caderno oficial.'),
  },
  {
    ...base(2024), id: 'disc_fuvest_2024_h05', subject: 'História', topicId: 'his_guerra_fria_contemporaneo',
    topic: 'Protestos contra a Guerra do Vietnã em fotografias',
    prompt: '[Duas fotografias em preto e branco de Marc Riboud (Magnum Photos), feitas em Washington, D.C., em 1967. Na primeira, "Anti-Vietnam war march", de 21 de outubro, uma multidão ocupa as margens de um grande espelho d\'água; em primeiro plano, de costas, um jovem traz na jaqueta uma imagem de túmulos em fileiras e uma frase em inglês. Na segunda, "Confronting the American National Guard outside the Pentagon during the 1967 anti-Vietnam march", uma jovem segura uma flor diante do rosto, a poucos centímetros das baionetas de uma fila de soldados de capacete.]\n\nTradução do texto legível na primeira imagem: "A Humanidade precisa pôr um fim à guerra, ou... um fim".\n\nFonte das imagens: magnumphotos.com.',
    subItems: [
      { letter: 'a', prompt: 'Que aspecto relativo à Guerra do Vietnã é apresentado nas imagens?' },
      { letter: 'b', prompt: 'Identifique um elemento de cada imagem que revele a posição dos manifestantes diante da Guerra do Vietnã.' },
      { letter: 'c', prompt: 'Cite duas razões que contribuíram para o fortalecimento da mobilização política exposta nas imagens.' },
    ],
    modelAnswer: [
      'Item a: a oposição à guerra dentro dos próprios Estados Unidos, com um movimento pacifista de massa que pedia o fim do conflito.',
      'Item b: na primeira imagem, a frase na jaqueta do jovem, que pede o fim da guerra. Na segunda, a flor que a jovem ergue diante das baionetas: um símbolo de paz oposto à força armada.',
      'Item c: (1) o recrutamento obrigatório de jovens e o número crescente de soldados mortos; (2) a divulgação, pela imprensa e pela televisão, da violência contra a população civil vietnamita, com bombardeios e uso de napalm. Também se pode citar a ligação do pacifismo com a contracultura, o movimento estudantil e a luta pelos direitos civis.',
    ],
    note: nota('H05', 'As fotografias não foram reproduzidas: estão descritas no enunciado e podem ser vistas no caderno oficial.'),
  },
  {
    ...base(2024), id: 'disc_fuvest_2024_h06', subject: 'História', topicId: 'his_republica_liberal_atual',
    topic: '"Milagre econômico": crescimento e desigualdade',
    prompt: 'Indicadores macroeconômicos selecionados, de 1968 a 1973, nesta ordem: 1968 | 1969 | 1970 | 1971 | 1972 | 1973.\n\n• Crescimento do PIB brasileiro (%): 9,8 | 9,5 | 10,4 | 11,3 | 11,9 | 14,0\n• Inflação brasileira (IGP, % a.a.): 25,5 | 19,3 | 19,3 | 19,5 | 15,7 | 15,5\n• População brasileira (mil habitantes): 88.337 | 90.733 | 93.139 | 95.551 | 97.975 | 100.417\n• Crescimento do PIB mundial (%): 4,5 | 6,0 | 3,4 | 3,7 | 4,7 | 5,9\n• Crescimento do PIB na América Latina (%): 6,9 | 7,1 | 6,9 | 6,7 | 6,9 | 8,4\n\nTabela elaborada a partir dos dados disponíveis em: GIAMBIAGI, F. et alii. (orgs.). Economia Brasileira Contemporânea. Rio de Janeiro: Campus, 2005, p. 247.\n\nA partir dos indicadores macroeconômicos selecionados, responda:',
    subItems: [
      { letter: 'a', prompt: 'Qual indicador da tabela justifica o argumento de que, à época, o Brasil vivia um "milagre econômico"?' },
      { letter: 'b', prompt: 'Compare as taxas de crescimento do PIB brasileiro com as taxas de crescimento do PIB nos conjuntos "América Latina" e "mundial", referidos na tabela, e caracterize o comportamento da inflação no período de 1968 a 1973.' },
      { letter: 'c', prompt: 'Por que o chamado milagre econômico não foi acompanhado pelo aumento do poder aquisitivo das camadas sociais mais pobres? Indique dois motivos.' },
    ],
    modelAnswer: [
      'Item a: o crescimento do PIB brasileiro, sempre acima de 9% ao ano, de 9,5% (1969) a 14,0% (1973).',
      'Item b: em todos os anos, o PIB brasileiro cresceu mais que o da América Latina (6,7% a 8,4%) e que o mundial (3,4% a 6,0%); em 1973, foram 14,0% contra 8,4% e 5,9%. A inflação caiu de 25,5% para 15,5% ao ano, uma queda de 10 pontos percentuais, com estabilidade perto de 19% entre 1969 e 1971. Ainda assim, continuou alta.',
      'Item c: (1) o arrocho salarial: a política do governo reajustava salários abaixo da inflação e da produtividade, o que favorecia os lucros; (2) a repressão da ditadura a sindicatos, greves e oposição, que tirou dos trabalhadores os meios de reivindicar aumentos. Também contribuiu a falta de políticas de distribuição de renda: o ganho do crescimento ficou concentrado nas faixas mais altas.',
    ],
    note: nota('H06', 'A tabela foi transcrita em lista. O caderno de respostas da banca dá 9,8% como o menor crescimento do período, mas a tabela traz 9,5% em 1969; a resposta-modelo segue a tabela.'),
  },

  // ── 2025 ──
  {
    ...base(2025), id: 'disc_fuvest_2025_m05', subject: 'Matemática', topicId: 'mat_sequencias_matrizes',
    topic: 'Sequência n/2ᵇ: progressão e soma inteira',
    prompt: 'Considere o quociente kₙ = n/2ᵇ, em que n, b ∈ ℕ*.',
    subItems: [
      { letter: 'a', prompt: 'Para b = 3, (kₙ) forma uma progressão. Indique se a progressão formada é aritmética ou geométrica e forneça o valor da razão.' },
      { letter: 'b', prompt: 'Se n é um número par e b ≤ 3, qual é o número máximo de casas decimais de kₙ?' },
      { letter: 'c', prompt: 'Qual é o menor n, em função de b, tal que k₁ + k₂ + ⋯ + kₙ é um número inteiro?' },
    ],
    modelAnswer: [
      'Item a: kₙ = n/8, com termos 1/8, 2/8, 3/8, … A diferença entre termos seguidos é constante: progressão aritmética de razão 1/8.',
      'Item b: seja n = 2a.\nb = 1: kₙ = a, inteiro.\nb = 2: kₙ = a/2, com no máximo 1 casa (0,5).\nb = 3: kₙ = a/4, com parte decimal 0; 0,25; 0,5 ou 0,75.\nO máximo é de 2 casas decimais.',
      'Item c: a soma é (1 + 2 + ⋯ + n)/2ᵇ = n(n + 1)/2ᵇ⁺¹. Entre n e n + 1, um é ímpar, então 2ᵇ⁺¹ precisa dividir o outro. Se dividir n, o menor valor é n = 2ᵇ⁺¹; se dividir n + 1, é n = 2ᵇ⁺¹ − 1. O menor é n = 2ᵇ⁺¹ − 1. Conferindo com b = 1: n = 3 e a soma é (1 + 2 + 3)/2 = 3.',
    ],
    note: nota('M05'),
  },
  {
    ...base(2025), id: 'disc_fuvest_2025_m06', subject: 'Matemática', topicId: 'mat_trigonometria',
    topic: 'Escultura e sombra: áreas e projeção ortogonal',
    prompt: 'A partir do recorte de um quadrado cujo lado mede 10 m, um artista plástico fez uma obra em metal representada na Figura 1, cuja planificação é mostrada na Figura 2.\n\nObserve as Figuras 1 e 2 para responder:\n\nNote e adote: sen 60° = √3/2; cos 60° = 1/2.',
    figures: [fig(2025, 'm06', 'Figura 1: escultura de chapas triangulares apoiada no solo, com o vértice A no alto e D, C e B embaixo. No solo, a sombra é o triângulo DMC, com ângulo reto em D e ângulo α em C. Figura 2: planificação no quadrado de lado 10 m. D e C são vértices do lado esquerdo, A é o centro do quadrado e B é o ponto médio do lado direito, com ângulo reto entre AB e esse lado. O triângulo DAC tem ângulo reto em A.')],
    subItems: [
      { letter: 'a', prompt: 'Supondo que a medida da área da sombra externa da escultura, representada pelo triângulo DMC, seja o dobro da medida da área do triângulo DAC, qual é a medida do ângulo α, indicado na Figura 1?' },
      { letter: 'b', prompt: 'Supondo que a medida da área do triângulo DMC seja k vezes a medida da área do triângulo DAC, determine o valor de k em função de α.' },
      { letter: 'c', prompt: 'Qual é a medida da projeção ortogonal do segmento AB no solo, supondo que o ângulo desse segmento em relação ao solo seja 60°?' },
    ],
    modelAnswer: [
      'Item a: DAC é um quarto do quadrado, com área 100/4 = 25 m². A sombra tem então 50 m². Como DMC é retângulo em D e DC = 10 m, 10 · MD/2 = 50 e MD = 10 m. Assim, tg α = MD/DC = 1 e α = 45°.',
      'Item b: no triângulo DMC, MD = 10 tg α, e a área é 10 · 10 tg α/2 = 50 tg α. De 50 tg α = 25k, vem k = 2 tg α. Para k = 2, volta-se ao resultado do item (a).',
      'Item c: A é o centro do quadrado e AB é perpendicular ao lado, logo AB = 5 m. A projeção mede AB · cos 60° = 5 · 1/2 = 2,5 m.',
    ],
    note: nota('M06'),
  },
  {
    ...base(2025), id: 'disc_fuvest_2025_g05', subject: 'Geografia', topicId: 'geo_climatologia_socioambiental',
    topic: 'Chuvas anômalas no deserto do Saara',
    prompt: '"Mais da metade do deserto do Saara recebe menos de 25 mm de precipitação ao longo do ano. Porém, devido a uma anomalia de precipitação, grande parte desse deserto apresentou neste ano (2024) chuvas muito acima do normal, potencialmente atingindo um máximo de 500% da média anual e mais de 1000% da precipitação normal nas regiões centrais. Embora essa quantidade possa não parecer alta, consideradas as médias históricas, o volume de chuvas de poucos dias em algumas áreas foi equivalente aos totais anuais."\n\nDisponível em https://metsul.com/. Adaptado.\n\nImagens: área do deserto do Saara antes das chuvas, em 14 de agosto de 2024, e após as chuvas, em 10 de setembro de 2024. NASA, 2024.\n\nSobre as chuvas na região do deserto do Saara e as imagens de satélite, responda:',
    figures: [fig(2025, 'g05', 'Duas imagens de satélite da mesma área entre Marrocos e Argélia. À esquerda, em agosto, o terreno é quase todo seco, em tons de bege e marrom. À direita, em setembro, aparecem manchas e fios verde-azulados, que a legenda identifica como corpos hídricos: rios que voltaram a correr e lagos em depressões, sobretudo no centro e no sudoeste da imagem.')],
    subItems: [
      { letter: 'a', prompt: 'Qual o principal sistema atmosférico responsável pela formação de chuva para essa região do deserto do Saara?' },
      { letter: 'b', prompt: 'Indique dois aspectos positivos resultantes desse aumento de precipitações.' },
      { letter: 'c', prompt: 'Explique um impacto ambiental observado após a ocorrência anômala de chuvas nessa região do Saara.' },
    ],
    modelAnswer: [
      'Item a: a Zona de Convergência Intertropical (ZCIT). No verão do hemisfério norte, ela se desloca para o norte; quando avança além do habitual, leva ar úmido e instável à borda do deserto.',
      'Item b: (1) maior disponibilidade de água, com recarga de lagos e aquíferos, para consumo humano e dos animais; (2) melhores condições para a agricultura e as pastagens, com menor gasto em irrigação.',
      'Item c: erosão e inundações repentinas. O solo do deserto tem pouca vegetação e, em muitos trechos, infiltra mal a água; a chuva concentrada escoa pela superfície, arrasta sedimentos, abre sulcos e enche vales e depressões secas. Os corpos d\'água da segunda imagem mostram esse acúmulo, que pode alagar povoados e oásis.',
    ],
    note: nota('G05', 'No item (a), a banca espera a ZCIT. Sobre o episódio das imagens, a NASA (Earth Observatory, "A Deluge for the Sahara") atribui a chuva de 7 e 8 de setembro de 2024 a um ciclone extratropical que cruzou o noroeste do Saara.'),
  },
  {
    ...base(2025), id: 'disc_fuvest_2025_g06', subject: 'Geografia', topicId: 'geo_geopolitica_regional',
    topic: 'Amazônia Azul: o limite marítimo do Brasil',
    prompt: '"Perguntar qual a extensão do Brasil a quem frequentou uma escola e aprendeu noções básicas de nossa geografia levará à resposta de 8,5 milhões de quilômetros quadrados. Esse dado, porém, está bem abaixo do que se considera hoje o tamanho real do território nacional. Desde 16 de novembro de 1994, com a entrada em vigor da Convenção das Nações Unidas sobre o Direito do Mar (CNUDM), aos 8.514.877 km² indicados pelo Instituto Brasileiro de Geografia e Estatística (IBGE) no mapa do Brasil, somam-se 3,5 milhões de km² de espaços marítimos, um vasto território ainda pouco considerado."\n\nASSAD, Leonor. Revista Ciência e Cultura, vol. 62, n. 3, 2010. Adaptado.\n\nEm 27 de agosto de 2024, o IBGE apresentou o novo limite leste do Sistema Costeiro-Marinho do país.\n\nMapa: Estados e Sistema Costeiro-Marinho do Brasil. IBGE, 2024. Adaptado.\n\nCom base no texto e no mapa, responda:',
    figures: [fig(2025, 'g06', 'Mapa do Brasil com os estados e, em roxo hachurado, uma larga faixa no Atlântico que acompanha todo o litoral, do Amapá ao Rio Grande do Sul. A faixa tem duas saliências arredondadas: uma a nordeste, no alto, perto da linha do Equador, e outra a leste, na altura do Espírito Santo. No Sul e no Sudeste ela também se alarga para o oceano.')],
    subItems: [
      { letter: 'a', prompt: 'Qual é a denominação da área que compreende o limite marítimo em destaque?' },
      { letter: 'b', prompt: 'Cite dois aspectos que promoveram a necessidade para o novo mapeamento.' },
      { letter: 'c', prompt: 'Explique qual a razão para o acréscimo das áreas de cobertura territorial nos extremos leste e nordeste do litoral brasileiro e indique o nome de uma delas.' },
    ],
    modelAnswer: [
      'Item a: Amazônia Azul.',
      'Item b: (1) afirmar a soberania e definir com precisão os limites sobre os quais o Brasil tem direitos no mar; (2) proteger e usar de forma planejada os recursos da área, como petróleo e gás, minerais, pesca e biodiversidade.',
      'Item c: nesses extremos há ilhas oceânicas brasileiras. O direito do mar permite contar a zona econômica exclusiva, de 200 milhas náuticas, também a partir de ilhas, e a presença brasileira nelas, com pesquisa científica e proteção ambiental, sustenta essa reivindicação. Daí os contornos arredondados do mapa. A nordeste está o Arquipélago de São Pedro e São Paulo; a leste, o de Trindade e Martim Vaz.',
    ],
    note: nota('G06', 'No item (c), a banca também aceita Fernando de Noronha.'),
  },
  {
    ...base(2025), id: 'disc_fuvest_2025_h05', subject: 'História', topicId: 'his_brasil_imperio',
    topic: 'Compadrio e dominação no Vale do Paraíba',
    prompt: 'Ao analisar as formas de dominação entre homens livres na zona rural do Vale do Paraíba no século XIX, a socióloga Maria Sylvia de Carvalho Franco afirmou:\n\n"O compadrio é uma instituição que permite essa aparente quebra de barreiras sociais entre as pessoas por ela ligadas. (...) Para que se tenha presente o quanto esse recurso foi explorado, basta lembrar o significado que \'apadrinhar\' adquiriu na vida pública e o suporte político representado pelos \'afilhados\'. Ampliando-se as trocas do compadrio para situações sociais, compreende-se como deriva dele toda uma intrincada rede de dívidas e obrigações, infindáveis porque sempre renovadas em cada uma de suas amortizações, num processo que se regenera em cada um dos momentos em que se consome."\n\nFRANCO, Maria Sylvia de Carvalho. Homens livres na ordem escravocrata. São Paulo: Ática, 1974, p. 78-79.',
    subItems: [
      { letter: 'a', prompt: 'Qual era a principal atividade econômica desenvolvida no Vale do Paraíba no século XIX?' },
      { letter: 'b', prompt: 'Cite um exemplo de subordinação política e um exemplo de obrigação social derivados da relação de "apadrinhamento" analisada no excerto.' },
      { letter: 'c', prompt: 'Diferencie a dominação vigente sob o regime da escravidão da forma de dominação social exercida pelo "apadrinhamento".' },
    ],
    modelAnswer: [
      'Item a: a cafeicultura, em grandes propriedades com trabalho escravizado, voltada para a exportação.',
      'Item b: subordinação política: o voto do afilhado ou compadre no candidato indicado pelo fazendeiro, prática do clientelismo. Obrigação social: a prestação de serviços ao padrinho em troca de proteção, de moradia ou de ajuda em caso de necessidade.',
      'Item c: na escravidão, a dominação era legal e direta: a pessoa escravizada era tratada como propriedade, e a obediência era imposta pela violência. No apadrinhamento, os dois lados eram juridicamente livres; a dominação era pessoal e disfarçada de laço afetivo e de favor. O dependente obedecia por gratidão, lealdade e dívida moral, sempre renovada, e a aparente proximidade escondia a desigualdade.',
    ],
    note: nota('H05'),
  },
  {
    ...base(2025), id: 'disc_fuvest_2025_h06', subject: 'História', topicId: 'his_moderna_iluminismo',
    topic: 'O cacau na Mesoamérica: bebida, moeda e expansão asteca',
    prompt: '"Assim como os Maias, os demais povos da Mesoamérica também cultivavam o cacau com duas finalidades; a primeira e provavelmente mais antiga, era produzir uma bebida tônica e refrescante, dissolvendo em água as amêndoas torradas e moídas e adicionando-lhes diversas especiarias, inclusive pimenta; a segunda, que iria encher de surpresa os europeus, era produzir as próprias amêndoas, uma vez que elas, como veremos a seguir, eram a moeda corrente na região. Não havia qualquer contradição entre esses valores de uso e de troca, pois o cacau-bebida era consumido exclusivamente pelas elites (nobres, guerreiros e ricos comerciantes). Um dos principais objetivos da expansão imperial dos Astecas na direção sudeste, durante o século XV, havia sido o de controlar as regiões produtoras de cacau no istmo de Tehuantepec e no litoral sul da Guatemala."\n\nPORRO, Antonio. Cacau e chocolate: dos hieroglifos maias à cozinha ocidental. Anais do Museu Paulista. v. 5. Jan/Dez 1997. p. 281.\n\nSegundo o excerto,',
    subItems: [
      { letter: 'a', prompt: 'de que modo o cacau era consumido pelos povos mesoamericanos antes da chegada dos europeus à América?' },
      { letter: 'b', prompt: 'cite os dois usos do cacau mencionados no texto.' },
      { letter: 'c', prompt: 'explique o papel do cacau como fator de distinção social e como motivação para o expansionismo territorial asteca.' },
    ],
    modelAnswer: [
      'Item a: como bebida, feita com as amêndoas torradas e moídas, dissolvidas em água e temperadas com especiarias, inclusive pimenta.',
      'Item b: (1) alimento, na forma de bebida tônica (valor de uso); (2) moeda, com as próprias amêndoas (valor de troca).',
      'Item c: distinção social: só nobres, guerreiros e ricos comerciantes tomavam a bebida, então consumi-la marcava a posição na hierarquia; era, além disso, consumir o próprio dinheiro. Expansionismo: por ser moeda e artigo de luxo, o cacau era riqueza estratégica. No século XV, os astecas avançaram para o sudeste para controlar as áreas produtoras, no istmo de Tehuantepec e no litoral sul da Guatemala.',
    ],
    note: nota('H06', 'No item (a), a banca também aceitou o consumo ritual do cacau.'),
  },

  // ── 2026 ──
  {
    ...base(2026), id: 'disc_fuvest_2026_m05', subject: 'Matemática', topicId: 'mat_geometria_espacial',
    topic: 'Luminária no vértice de uma pirâmide dentro do cubo',
    prompt: 'Deseja-se instalar uma luminária a uma certa altura do teto. A luminária está posicionada no vértice P de uma pirâmide regular de base quadrada que, por sua vez, está inscrita em um cubo de lado 4 m, conforme a imagem a seguir. As projeções da luminária no plano do teto e chão são representadas, respectivamente, pelos pontos R e Q, que coincidem com a intersecção das diagonais dos quadrados DCGH e ABFE.',
    figures: [fig(2026, 'm05', 'Cubo de aresta 4 m, sem escala. O chão é o quadrado ABFE e o teto é o quadrado DCGH; a face do fundo é EFGH. Do ponto P, no interior, partem quatro arestas até A, B, F e E, formando a pirâmide. R está acima de P, no teto; Q está abaixo, no chão; S é a projeção de P na face do fundo.')],
    subItems: [
      { letter: 'a', prompt: 'Admitindo que as arestas laterais da pirâmide medem 3 m, a qual distância a luminária está do chão?' },
      { letter: 'b', prompt: 'Supondo que as arestas laterais da pirâmide formam um ângulo de 45º com o chão, qual é o comprimento, em metros, da aresta lateral da pirâmide?' },
      { letter: 'c', prompt: 'Considerando a projeção ortogonal do ponto P no plano do fundo do cubo, representada pelo ponto S, qual será o comprimento da projeção da aresta PF no plano EFGH, se a altura PQ for de 2√2 m?' },
    ],
    modelAnswer: [
      'Item a: a diagonal da base mede 4√2 m, logo QB = 2√2 m. No triângulo PQB, retângulo em Q, 3² = PQ² + (2√2)², e PQ² = 9 − 8 = 1. A luminária está a 1 m do chão.',
      'Item b: o ângulo entre a aresta PB e o chão é PB̂Q = 45°, então cos 45° = QB/PB. PB = 2√2/(√2/2) = 4 m.',
      'Item c: F já está no plano EFGH, então a projeção de PF é o segmento SF. Seja M o ponto médio de EF, projeção de Q nesse plano: MF = 2 m e SM = PQ = 2√2 m. Logo SF = √(2² + (2√2)²) = √12 = 2√3 m.',
    ],
    note: nota('M05'),
  },
  {
    ...base(2026), id: 'disc_fuvest_2026_m06', subject: 'Matemática', topicId: 'mat_funcoes',
    topic: 'Função modular |x|/d: interseções e áreas',
    prompt: 'Considere a função real modular f(x) = |x|/d, onde d > 0.',
    subItems: [
      { letter: 'a', prompt: 'Quais são os pontos de interseção entre a reta y = 1 e o gráfico de f(x) para d = 1?' },
      { letter: 'b', prompt: 'Qual a área da região obtida à direita do eixo Oy, abaixo da reta y = 2 e acima do gráfico de f(x) para d = 2?' },
      { letter: 'c', prompt: 'Qual é a área da região formada abaixo da reta y = d e acima do gráfico de f(x)?' },
    ],
    modelAnswer: [
      'Item a: |x| = 1, logo x = 1 ou x = −1. Os pontos são (1, 1) e (−1, 1).',
      'Item b: com d = 2 e x ≥ 0, f(x) = x/2, que encontra y = 2 em x = 4. A região é o triângulo de vértices (0, 0), (0, 2) e (4, 2), de área 4 · 2/2 = 4.',
      'Item c: |x|/d = d dá |x| = d², isto é, x = ±d². A região é um triângulo com vértice na origem, base 2d² sobre a reta y = d e altura d. Área = 2d² · d/2 = d³.',
    ],
    note: nota('M06'),
  },
  {
    ...base(2026), id: 'disc_fuvest_2026_g05', subject: 'Geografia', topicId: 'geo_cartografia',
    topic: 'Imagens de satélite: Faixa de Gaza em 2021 e 2024',
    prompt: 'Uma representação espacial muito comum em nosso cotidiano são as imagens aéreas, geradas por meio de satélites artificiais, fotografias aéreas ou drones. Com sua utilização, é possível responder várias questões espaciais para entender determinados fenômenos (naturais ou sociais). Em geral, capturam-se imagens em diferentes temporalidades para que seja possível compará-las, utilizando para isso atributos espaciais que ajudam a identificar a realidade. Observe as imagens para analisar, por meio das paisagens, as informações geográficas.\n\n[Título: "Imagens de satélite que representam a transição entre a faixa de Gaza e Israel". Duas imagens da mesma área, de 2021 e de 2024, divididas por uma linha vermelha. À esquerda da linha, em Gaza, a imagem de 2021 mostra um núcleo urbano denso, em cinza e branco, cercado de pequenos lotes em tons alaranjados e verdes. Na de 2024, os contornos dos prédios quase não se distinguem: há uma mancha acinzentada no lugar do núcleo, e os arredores estão marrons, com muitos trechos de solo exposto. À direita da linha, em Israel, grandes lotes agrícolas retangulares mantêm o mesmo desenho nas duas datas e mudam só de cor, conforme o cultivo.]\n\nCom base no texto e comparando as imagens, responda:',
    subItems: [
      { letter: 'a', prompt: 'Quais variáveis visuais permitem perceber a modificação da área verificada nas imagens?' },
      { letter: 'b', prompt: 'A partir das imagens apresentadas, indique e explique um atributo espacial que permite a análise espácio-temporal das paisagens urbana e rural.' },
      { letter: 'c', prompt: 'Aponte e explique uma característica da evolução da paisagem que indica um fenômeno atual e possível de ser percebido por meio das imagens.' },
    ],
    modelAnswer: [
      'Item a: a cor, a tonalidade, a textura e a forma (contorno) dos elementos.',
      'Item b: o arranjo espacial, isto é, o modo como as formas se distribuem e se organizam. No lado rural, à direita da linha, os grandes lotes retangulares conservam o desenho entre 2021 e 2024, sinal de continuidade do uso agrícola. No lado urbano, à esquerda, a trama densa de construções se desfaz, sinal de ruptura. Comparar o arranjo nas duas datas mostra o que permaneceu e o que mudou.',
      'Item c: a destruição da área construída e dos cultivos na Faixa de Gaza, visível na perda dos contornos dos prédios e no avanço do solo exposto. Ela indica o conflito armado entre Israel e o Hamas, intensificado a partir de outubro de 2023, com devastação urbana e deslocamento forçado da população. A mudança se concentra em um lado da linha divisória, o que revela o caráter territorial do conflito.',
    ],
    note: nota('G05', 'As imagens de satélite não foram reproduzidas: estão descritas no enunciado e podem ser vistas no caderno oficial.'),
  },
  {
    ...base(2026), id: 'disc_fuvest_2026_h05', subject: 'História', topicId: 'his_imperialismo_guerras',
    topic: 'As vinhas da ira: Grande Depressão no campo',
    prompt: '"– Mas esta terra é a nossa terra. A gente cultivou, fez ela produzir. Nascemos aqui, demos a nossa vida a ela e queremos morrer aqui. Mesmo que não preste, ela é nossa. [...] É isto o que dá direito de propriedade, e não um monte de papéis, cheio de números. [...]\n\n– Oh, sentimos muito – disseram os representantes. – O banco, dono de todas essas terras, vinte mil hectares de terra, não pode ser responsável. Vocês estão numa terra que não é de vocês, não lhes pertence. Talvez vocês consigam trabalho lá na fronteira, no outono, na colheita de algodão. [...] Por que não vão para oeste, para a Califórnia. Lá há muito trabalho e nunca faz frio. [...]\n\nE o homem do trator dizia:\n\n– O que é que eu vou fazer? Tenho que pensar na minha família. São três dólares, que vêm todo dia. Os tempos mudaram, não sabe disso? Não se pode mais viver da terra, a não ser que se tenha dois, cinco, dez mil hectares e um trator. A lavoura já não é mais para pobretões como a gente. [...]"\n\nSTEINBECK, John. As vinhas da ira. Rio de Janeiro: Record, 2022, tradução: Herbert Caro e Ernesto Vinhaes. (Originalmente publicado em 1939).\n\nOs excertos apresentam diálogos travados entre personagens do romance e abordam as transformações econômicas no setor agrícola dos Estados Unidos nas décadas de 1920 e 1930. Responda às questões:',
    subItems: [
      { letter: 'a', prompt: 'Como é denominado o processo histórico retratado no romance?' },
      { letter: 'b', prompt: 'A partir do excerto, aponte dois fenômenos na história social dos Estados Unidos, decorrentes da concentração de terras e mecanização da agricultura.' },
      { letter: 'c', prompt: 'Indique as modalidades de propriedade fundiária e as respectivas relações de trabalho mencionadas no texto.' },
    ],
    modelAnswer: [
      'Item a: a Grande Depressão, crise que se seguiu à quebra da Bolsa de Nova York em 1929.',
      'Item b: (1) a expulsão de famílias do campo e a migração em massa, sobretudo para a Califórnia; (2) a redução do número de trabalhadores necessários e a passagem do agricultor a assalariado temporário ou diarista, como na colheita do algodão e no serviço do tratorista, pago a três dólares por dia.',
      'Item c: (1) a pequena posse familiar, que os moradores consideram sua porque nasceram, trabalharam e morreram nela, com trabalho da própria família, muitas vezes como arrendatária ou meeira; (2) a grande propriedade privada, garantida por documentos e nas mãos do banco, mecanizada e com trabalho assalariado, como o do homem do trator.',
    ],
    note: nota('H05', 'O excerto do romance foi abreviado; os cortes estão marcados com [...].'),
  },
  {
    ...base(2026), id: 'disc_fuvest_2026_h06', subject: 'História', topicId: 'his_imperialismo_guerras',
    topic: 'Balada de amor ao vento: colonialismo em Moçambique e Angola',
    prompt: 'Excerto 1:\n\n"[...] o meu marido estava bêbado de morrer, vai torturar-me, este búfalo louco, por Deus!\n– Sarnau, estás zangada?\n– Não, não estou.\n– Mas choraste. A bofetada que te dei foi só uma disciplina para aprenderes a não fazer ciúmes. Gosto muito de ti, Sarnau. És a minha primeira mulher. É tua toda a honra deste território. [...]"\n\nExcerto 2:\n\n"As vozes cantam, o canavial balança, a máquina gira. De repente ouve-se um grito e o trabalho para. [Um homem morre, puxado pelas roldanas da máquina.]\n– Parem! – gritou o colono. – Dois de vocês encarregam-se do homem. Outros limpam a máquina, rápido, tempo é dinheiro! [...]\nEm cada noite eram presenteados com um cadáver vitimado por uma cobra, uma máquina, febre, ou pelo calor excessivo das torradeiras de café.\n– Depressa, Damião, vai chamar o padre Moçambique e o curandeiro Januário. [...]\nMwando, o padre Moçambique, chegou trajando a sua batina de pano cru, chapéu de palha e pés descalços, levando a Bíblia na mão esquerda. Logo a seguir chegou também o angolano Januário. Todos se ergueram, tiraram os chapéus curvando-se numa vênia, em saudação aos seus dirigentes."\n\nPaulina Chiziane. Balada de amor ao vento. São Paulo: Companhia das Letras, 2022.\n\nCada um dos excertos menciona um dos protagonistas do romance: Sarnau, em Moçambique e Mwando, em Angola. A partir do contexto apresentado,',
    subItems: [
      { letter: 'a', prompt: 'indique qual é a situação política de Angola e Moçambique no período em que ocorrem os episódios relatados nos excertos.' },
      { letter: 'b', prompt: 'aponte dois traços das relações entre gêneros na sociedade em que se passa o excerto que enfoca Sarnau.' },
      { letter: 'c', prompt: 'caracterize as relações religiosas e de trabalho presentes no excerto que menciona Mwando.' },
    ],
    modelAnswer: [
      'Item a: os dois territórios eram colônias de Portugal, situação que só terminou com as independências de 1975.',
      'Item b: (1) o patriarcalismo: o marido agride Sarnau e trata a violência como "disciplina", e ela não pode expressar sua revolta; (2) a poligamia: ele a chama de "primeira mulher", posição de honra entre as esposas de um chefe.',
      'Item c: trabalho: exploração extrema, sem proteção. Trabalhadores africanos morrem em máquinas, por febre, por picadas ou pelo calor, e o colono só se preocupa em retomar a produção ("tempo é dinheiro"). Religião: convivência e mistura de crenças. O padre, com batina e Bíblia, representa o catolicismo trazido pela colonização; o curandeiro, as tradições africanas. Os dois são chamados para o mesmo morto e saudados como dirigentes.',
    ],
    note: nota('H06', 'Os excertos do romance foram abreviados: os cortes estão marcados com [...], e um trecho foi resumido entre colchetes.'),
  },
];

export const FUVEST_COMPLEMENTO_IDS = fuvestComplementoDiscursive.map((q) => q.id);

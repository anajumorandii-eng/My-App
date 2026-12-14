import type { ChapterTheory } from '../types';

export const ufmsTheory: Record<string, ChapterTheory> = {
  'mat_geometria_espacial::Sólidos de Revolução': {
    howItFalls: 'A UFMS pede volumes de troncos, reconstrução do cone a partir da planificação e decomposição de esculturas em sólidos conhecidos. A decisão principal costuma vir antes da conta: descobrir quais medidas da figura plana viram raio, altura ou geratriz.',
    explanation: [
      'Ao girar a região em torno de um eixo, a distância perpendicular ao eixo se torna o raio da seção circular. Um retângulo apoiado no eixo produz um cilindro; um triângulo retângulo que gira em torno de um cateto produz um cone; um semicírculo que gira em torno do diâmetro produz uma esfera. Para uma escultura, corte mentalmente o sólido em peças e subtraia os vazios.',
      'Se um setor circular é enrolado, o arco vira a circunferência da base do cone e o raio do setor vira a geratriz. O raio da base sai da igualdade entre os comprimentos; a altura sai de Pitágoras. Já um tronco pode ser visto como um cone maior menos um cone semelhante: os raios das seções variam linearmente com a altura. Essa semelhança leva à fórmula do volume com três termos, incluindo o produto dos dois raios.',
    ].join('\n\n'),
    formulas: [
      { tex: String.raw`V_\text{tronco}=\frac{\pi h}{3}(R^2+Rr+r^2)`, meaning: 'R e r são os raios das bases; h é a distância perpendicular entre elas.' },
      { tex: String.raw`r=\frac{\theta}{360^\circ}g,\quad h=\sqrt{g^2-r^2}`, meaning: 'Cone formado de um setor de raio g e ângulo central θ medido em graus.' },
    ],
    applications: ['Capacidade de recipientes em cm³ ou mL.', 'Planificação de moldes cônicos.', 'Esculturas que combinam sólidos ou têm cavidades.'],
    strategy: ['Marque o eixo ou as bases e diferencie raio, diâmetro, altura e geratriz.', 'Escreva a soma ou diferença dos volumes antes de substituir os números. Confira a unidade cúbica.'],
    examples: [{
      title: 'Capacidade de um reservatório',
      prompt: 'Um reservatório em forma de tronco de cone tem diâmetros internos de 8 cm e 12 cm, e altura de 9 cm. Qual é o volume?',
      steps: ['Os raios são 4 cm e 6 cm.', String.raw`O volume é $\frac{9\pi}{3}(36+24+16)=228\pi\,\mathrm{cm}^3$.`, 'O resultado fica entre os volumes dos cilindros de mesma altura e raios 4 e 6, um teste de plausibilidade.'],
    }],
    traps: [
      { trap: 'Usar o diâmetro no lugar do raio.', fix: 'Divida os diâmetros por dois antes de elevar ao quadrado.' },
      { trap: 'Somar o volume de uma cavidade.', fix: 'Faça o volume cheio menos o volume retirado.' },
    ],
    patterns: [
      { title: 'Capacidade de um tronco', questions: ['2019 q21', '2022 q27'], asks: 'Calcular o volume com as dimensões das duas bases e a altura.', solve: ['Converta diâmetros em raios, se necessário.', 'Aplique a fórmula do tronco e converta cm³ em mL quando solicitado.'], distractors: 'Trocam raio por diâmetro ou aplicam a fórmula do cilindro com um único raio.' },
      { title: 'Do setor circular ao cone', questions: ['2025 q28'], asks: 'Reconstruir as medidas de um cone formado ao enrolar um setor circular.', solve: ['Iguale o comprimento do arco ao perímetro da base.', 'Relacione a geratriz, o raio da base e a altura por Pitágoras.'], distractors: 'Usam o raio do setor como se fosse o raio da base ou a altura.' },
      { title: 'Composição e subtração de sólidos', questions: ['2020 q22', '2021 q19', '2024 q25'], asks: 'Ler uma figura e combinar as contribuições das peças ou da cavidade.', solve: ['Identifique quais peças são geradas ou dadas e calcule as medidas de cada uma.', 'Some peças que ocupam volume e subtraia a parte removida.'], distractors: 'Contam a esfera inteira no lugar da metade ou confundem a área do contorno com o volume.' },
    ],
  },
  'por_texto::Fatores de Textualidade': {
    howItFalls: 'A banca sublinha um pronome, uma expressão ou um sinal de pontuação e pergunta o que ele recupera ou qual relação produz. Compare as alternativas com o período inteiro e com os parágrafos vizinhos.',
    explanation: [
      'A coesão referencial liga expressões a pessoas, objetos ou ideias. Na anáfora, a expressão aponta para algo que já apareceu. Na catáfora, o texto apresenta uma expressão geral e revela seu conteúdo depois. O referente pode ser uma oração inteira. A palavra mais próxima é só uma candidata: concordância, regência e sentido precisam caber juntos.',
      'A coesão sequencial conecta passagens por adição, contraste, causa, conclusão ou outras relações. Um conector dá uma pista, mas não decide sozinho: em “tentou novamente e falhou”, a segunda ação pode contrariar a expectativa gerada pela primeira. Até a pontuação pode deixar a relação implícita. Coerência é o sentido que o leitor constrói no conjunto, inclusive com informações e inferências que não vêm marcadas por um conector.',
    ].join('\n\n'),
    applications: ['Rastrear os participantes de uma notícia.', 'Interpretar a relação entre orações justapostas.', 'Revisar um parágrafo de redação para retirar ambiguidades.'],
    strategy: ['Reponha cada referente candidato no lugar da expressão e releia.', 'Teste a relação entre as orações com paráfrases como “além disso”, “porém” ou “por isso”.'],
    examples: [{
      title: 'A pista vem depois',
      prompt: '“Só isto faltava no relatório: a origem dos dados. Sem ela, a conclusão ficou frágil.” A que se referem “isto” e “ela”?',
      steps: ['“Isto” antecipa “a origem dos dados”: é catáfora.', '“Ela” retoma “a origem dos dados”: é anáfora. “Conclusão” é feminina, mas aparece depois e não explica a falta indicada na primeira frase.'],
    }],
    traps: [
      { trap: 'Escolher o substantivo mais próximo.', fix: 'Substitua o pronome por esse substantivo e veja se a frase mantém o sentido.' },
      { trap: 'Decidir a relação pelo conector isolado.', fix: 'Leia o que vem dos dois lados e teste uma paráfrase.' },
    ],
    patterns: [
      { title: 'Retomada ou antecipação', questions: ['2019 q12', '2022 q10', '2024 q8', '2026 q7'], asks: 'Identificar ou substituir uma expressão referencial sem mudar a informação.', solve: ['Localize os candidatos dos dois lados da expressão.', 'Teste concordância e sentido com uma substituição explícita.'], distractors: 'Oferecem um termo próximo ou de gênero compatível que muda a ideia retomada.' },
      { title: 'Conectivos e pontuação', questions: ['2023 q7', '2025 q8'], asks: 'Explicar a ligação de orações ou itens e distinguir relações como adição e oposição.', solve: ['Identifique as unidades ligadas.', 'Compare a relação indicada na alternativa com a leitura do período.'], distractors: 'Atribuem valor causal ou conclusivo a uma relação que só adiciona ou contrapõe ideias.' },
    ],
  },
  'geo_fisica_brasil::Políticas Ambientais Brasileiras': {
    howItFalls: 'A UFMS pede a distinção entre os grupos do SNUC e o reconhecimento de instrumentos como o zoneamento e o licenciamento. O enunciado pode dar uma definição legal e pedir o nome, ou trocar duas categorias nas alternativas.',
    explanation: [
      'O Sistema Nacional de Unidades de Conservação (Lei 9.985/2000) organiza as unidades em Proteção Integral e Uso Sustentável. No primeiro grupo, o objetivo básico é preservar a natureza e a regra é o uso indireto, com as exceções previstas em lei. No segundo, a conservação é compatibilizada com o uso sustentável de parte dos recursos, conforme a categoria. Parques Nacionais e Estações Ecológicas são de Proteção Integral; Reservas Extrativistas e Áreas de Proteção Ambiental são de Uso Sustentável.',
      'O Zoneamento Ecológico-Econômico (Decreto 4.297/2002) trata da organização do território: estabelece diretrizes para atividades em zonas diferentes conforme suas potencialidades e limitações. Já o licenciamento avalia e estabelece condições para um empreendimento ou atividade. Zonear uma região, criar uma unidade de conservação e licenciar uma atividade são decisões com objetos diferentes.',
    ].join('\n\n'),
    applications: ['Conservação da biodiversidade e de paisagens.', 'Planejamento de uso do solo e proteção de mananciais.', 'Avaliação de empreendimentos potencialmente poluidores.'],
    strategy: ['Pergunte se a situação descreve uma área protegida, regras territoriais ou um empreendimento.', 'Para uma unidade de conservação, classifique a categoria pelo nome e pelo tipo de uso permitido.'],
    examples: [{
      title: 'Várzea, floresta e empreendimento',
      prompt: 'Um plano separa uma bacia em zonas com restrições de uso. Em outra medida, cria-se uma Reserva Extrativista. Uma indústria é submetida a procedimento de autorização ambiental. Classifique as três medidas.',
      steps: ['A divisão com diretrizes por zona é o ZEE.', 'A Reserva Extrativista é uma unidade do grupo de Uso Sustentável.', 'A análise do empreendimento pertence ao licenciamento ambiental.'],
    }],
    traps: [
      { trap: 'Colocar toda unidade com “reserva” no mesmo grupo.', fix: 'Reserva Biológica é de Proteção Integral; Reserva Extrativista é de Uso Sustentável.' },
      { trap: 'Tratar a previsão de uso no zoneamento como licença de operação.', fix: 'A regra territorial não substitui a avaliação e as autorizações aplicáveis ao empreendimento.' },
    ],
    patterns: [
      { title: 'Classificação de unidades de conservação', questions: ['2020 q47', '2023 q48', '2026 q47'], asks: 'Reconhecer a finalidade do SNUC, distinguir os dois grupos e classificar suas categorias.', solve: ['Associe preservação e uso indireto à Proteção Integral.', 'Verifique se a categoria da alternativa realmente pertence ao grupo indicado.'], distractors: 'Trocam a finalidade dos grupos ou listam categorias de grupos diferentes como equivalentes.' },
      { title: 'Diretrizes de uso do território', questions: ['2020 q50', '2025 q46'], asks: 'Identificar o ZEE ou reconhecer como ele pode orientar atividades em cada zona.', solve: ['Procure a delimitação espacial e a compatibilidade entre usos e características ambientais.'], distractors: 'Reduzem o zoneamento a uma autorização individual ou ignoram suas restrições de uso.' },
      { title: 'Autorização de atividade potencialmente poluidora', questions: ['2021 q46'], asks: 'Reconhecer o procedimento descrito a partir do que o órgão ambiental avalia.', solve: ['Observe se o texto trata da localização, instalação, ampliação ou operação de um empreendimento.'], distractors: 'Confundem o procedimento de licenciamento com instrumentos de planejamento territorial.' },
    ],
  },
  'mat_dados_probabilidade::Estatística Descritiva': {
    howItFalls: 'A UFMS usa listas de notas e gastos, tabelas esportivas e séries de cotações. O comando define quais dados entram. A prova alterna entre medidas de centro, média de grupos com tamanhos diferentes e amplitude.',
    explanation: [
      'A média repassa igualmente a soma entre as observações; por isso, um valor muito grande pode puxá-la para cima. A mediana localiza o centro da lista em ordem. Para quantidade par, calcule a média das duas posições centrais. A moda é o valor com maior frequência e pode haver empate. Já a amplitude é a diferença entre os extremos e mede dispersão, não centro.',
      'Para combinar médias de grupos, recupere o total aproximado ou exato de cada grupo multiplicando a média pelo seu tamanho. Some os totais e divida pelo número total de pessoas. Se os pesos forem proporções que somam 1, basta somar os produtos das médias pelas proporções. A média simples das médias equivale a atribuir o mesmo peso a cada grupo, mesmo quando eles têm tamanhos diferentes.',
    ].join('\n\n'),
    formulas: [
      { tex: String.raw`\bar x=\frac{\sum_i n_i x_i}{\sum_i n_i}`, meaning: 'O peso nᵢ pode ser a frequência do valor xᵢ ou o tamanho do grupo cuja média é xᵢ.' },
      { tex: String.raw`A=x_{\max}-x_{\min}`, meaning: 'A amplitude usa o maior e o menor valor dentro do recorte pedido.' },
    ],
    applications: ['Comparar desempenho em tabelas de notas.', 'Resumir os gastos de uma amostra.', 'Combinar médias de grupos de tamanhos diferentes.'],
    strategy: ['Sublinhe a coluna, o período e o grupo pedidos.', 'Conte e ordene os dados se houver mediana. Se houver agrupamento, anote os pesos antes de calcular.'],
    examples: [{
      title: 'Média e centro da amostra',
      prompt: 'Cinco tempos de espera, em minutos, são 6, 6, 8, 10 e 20. Ache a média, a mediana, a moda e a amplitude.',
      steps: ['A soma é 50, então a média é 10 minutos.', 'O terceiro dado é 8, a mediana. O valor 6 é a moda, pois aparece duas vezes.', 'A amplitude é 20 − 6 = 14 minutos.'],
    }],
    traps: [
      { trap: 'Ler a mediana da lista na ordem do enunciado.', fix: 'Ordene as observações, mantendo repetições.' },
      { trap: 'Tirar média simples de dois grupos com tamanhos diferentes.', fix: 'Pondere pela quantidade de observações em cada grupo.' },
    ],
    patterns: [
      { title: 'Medidas de centro a partir de listas ou tabelas', questions: ['2019 q24', '2023 q20', '2024 q30', '2026 q30'], asks: 'Calcular ou comparar média, moda e mediana a partir dos valores selecionados.', solve: ['Extraia apenas a coluna ou conjunto de interesse.', 'Calcule a soma, confira frequências e ordene quando a mediana for necessária.'], distractors: 'Confundem posição central com valor mais frequente ou calculam sobre a coluna errada.' },
      { title: 'Média de grupos de tamanhos diferentes', questions: ['2024 q18'], asks: 'Obter a média geral a partir das médias parciais e das proporções dos grupos.', solve: ['Multiplique as médias pelas frações dos grupos e some os produtos.'], distractors: 'Dão o mesmo peso a todos os grupos ou trocam as proporções informadas.' },
      { title: 'Extremos de uma série', questions: ['2022 q26'], asks: 'Encontrar a amplitude considerando as colunas e os dias pedidos.', solve: ['Procure os dois extremos no recorte inteiro e subtraia o menor do maior.'], distractors: 'Usam só uma coluna, ou calculam a variação numa única data.' },
    ],
  },
  'qui_modelos_atomicos::Evolução dos Modelos Atômicos': {
    howItFalls: 'A UFMS liga modelos a evidências, usa a estrutura do átomo para testar postulados de Dalton e pede inferências a partir de níveis de energia ou isótopos. Reconhecer o nome ajuda, mas é preciso distinguir o que cada modelo explica.',
    explanation: [
      'Dalton formulou um modelo de átomos que se combinam em proporções definidas. A descoberta do elétron mostrou que o átomo tem partes carregadas. No modelo de Thomson, os elétrons estavam incrustados numa distribuição positiva. No espalhamento de partículas alfa, os raros desvios grandes indicaram uma região pequena, densa e positiva: o núcleo de Rutherford. Bohr introduziu níveis discretos para explicar as linhas espectrais do hidrogênio. Na emissão, o elétron passa para um nível de energia menor e o fóton carrega a diferença.',
      'O número de prótons Z define o elemento. O número de massa A soma prótons e nêutrons. Isótopos têm o mesmo Z e A diferente: podem apresentar propriedades químicas semelhantes, mas não massas idênticas. Isso limita o postulado histórico de Dalton sobre a identidade de massa dentro do mesmo elemento.',
    ].join('\n\n'),
    formulas: [
      { tex: String.raw`N=A-Z,\qquad E_\text{fóton}=E_i-E_f=h\nu`, meaning: 'N é o número de nêutrons. Na emissão, o nível inicial tem energia maior que o final; h é a constante de Planck e ν é a frequência.' },
    ],
    applications: ['Interpretar espectros de emissão.', 'Comparar isótopos de um mesmo elemento.', 'Relacionar evidências experimentais às mudanças dos modelos.'],
    strategy: ['Associe o fenômeno observado à propriedade do modelo que o explica.', 'Em isótopos, compare Z antes de A. Em um esquema de níveis, compare diferenças de energia, não diferenças entre números de nível.'],
    examples: [{
      title: 'Identidade do elemento e transição de energia',
      prompt: 'Duas espécies têm Z = 12 e números de massa 24 e 26. Um átomo emite um fóton ao passar de −2 eV para −7 eV. Classifique as espécies e determine a energia do fóton.',
      steps: ['As duas têm 12 prótons e, respectivamente, 12 e 14 nêutrons. São isótopos.', 'A energia do fóton é (−2) − (−7) = 5 eV. A emissão retira essa energia do átomo.'],
    }],
    traps: [
      { trap: 'Atribuir os níveis quantizados ao modelo original de Rutherford.', fix: 'Rutherford propôs o núcleo; Bohr introduziu níveis para explicar o espectro.' },
      { trap: 'Achar que mudar o número de nêutrons muda o elemento.', fix: 'O elemento é determinado por Z, o número de prótons.' },
    ],
    patterns: [
      { title: 'Evidência e estrutura proposta', questions: ['2022 q41', '2025 q44'], asks: 'Distinguir modelos pela presença de elétrons, núcleo ou níveis quantizados.', solve: ['Identifique a característica descrita.', 'Confira se ela pertence ao modelo ou se foi acrescentada depois.'], distractors: 'Atribuem a um modelo uma propriedade explicada por uma proposta posterior.' },
      { title: 'Isótopos, massa e combinações', questions: ['2021 q41', '2023 q41', '2024 q43'], asks: 'Comparar espécies de mesmo elemento ou contar moléculas formadas com isótopos.', solve: ['Use Z para identificar o elemento e A para distinguir os isótopos.', 'Se houver contagem, confira se trocar posições equivalentes cria uma molécula diferente.'], distractors: 'Confundem massa com número de prótons ou contam duas vezes pares equivalentes.' },
      { title: 'Comparação de transições no espectro', questions: ['2022 q44'], asks: 'Relacionar as diferenças de energia entre níveis às frequências emitidas.', solve: ['Leia a energia inicial e final de cada transição.', 'Ordene as diferenças positivas e use a proporcionalidade entre energia do fóton e frequência.'], distractors: 'Pressupõem que os níveis são igualmente espaçados ou ordenam pela energia final isolada.' },
    ],
  },
  'mat_geometria_analitica::Posições Relativas entre Duas Retas': {
    howItFalls: 'A UFMS apresenta retas por pontos, equações ou mapas. A banca pede classificação, interseção ou construção de uma perpendicular, às vezes com um dado de outra figura, como o centro de uma circunferência.',
    explanation: [
      'O coeficiente angular mede quanto y varia por unidade de x. Retas não verticais com mesmo coeficiente angular são paralelas se tiverem interceptos diferentes e coincidentes se tiverem o mesmo intercepto. Com coeficientes diferentes, são concorrentes. Para achar o cruzamento, procure um par que satisfaça as duas equações. Retas verticais têm equação x = constante e precisam ser tratadas sem divisão por zero.',
      'Para duas retas de inclinação finita, o produto dos coeficientes angulares é −1 quando são perpendiculares. Isso vem do produto escalar dos vetores diretores: os vetores (1, m₁) e (1, m₂) são ortogonais quando o produto escalar é zero. Uma reta vertical e uma horizontal também são perpendiculares. Para construir a perpendicular, depois da direção, use o ponto de passagem; só conhecer a inclinação não fixa a reta.',
    ].join('\n\n'),
    formulas: [
      { tex: String.raw`m=\frac{y_2-y_1}{x_2-x_1},\qquad y-y_0=m(x-x_0)`, meaning: 'A primeira fórmula exige pontos com abscissas diferentes; a segunda fixa a reta de inclinação m que passa por (x₀, y₀).' },
    ],
    applications: ['Classificar direções de avenidas em um mapa.', 'Calcular o cruzamento de duas trajetórias retilíneas.', 'Construir um segmento normal a uma direção conhecida.'],
    strategy: ['Escreva as equações na mesma forma ou extraia um vetor diretor de cada reta.', 'Separe o caso vertical antes de usar coeficientes angulares. Se houver um ponto candidato, substitua suas coordenadas.'],
    examples: [{
      title: 'Perpendicular por um ponto dado',
      prompt: 'Ache a equação da reta perpendicular à que liga (0, 2) e (4, 4), passando por (3, 1).',
      steps: ['A direção dada tem inclinação (4 − 2)/(4 − 0) = 1/2. A perpendicular tem inclinação −2.', 'Logo, y − 1 = −2(x − 3), ou y = −2x + 7. Ao substituir x = 3, obtemos y = 1.'],
    }],
    traps: [
      { trap: 'Mudar só o sinal para encontrar a perpendicular.', fix: 'Use o inverso com sinal trocado, ou verifique se o produto das inclinações é −1.' },
      { trap: 'Chamar quaisquer retas de mesma inclinação de paralelas distintas.', fix: 'Compare os interceptos para verificar se as retas coincidem.' },
    ],
    patterns: [
      { title: 'Paralelismo e interseção', questions: ['2019 q25', '2023 q25', '2024 q29'], asks: 'Comparar direções a partir de mapa, pontos ou equações e reconhecer a posição relativa.', solve: ['Extraia a direção e trate retas verticais separadamente.', 'Para inclinações iguais, confira coincidência; para diferentes, procure a interseção quando o comando pedir.'], distractors: 'Tomam toda interseção como perpendicular ou comparam equações sem normalizar os coeficientes.' },
      { title: 'Construção de uma perpendicular', questions: ['2022 q25', '2025 q24'], asks: 'Determinar a equação ou um ponto de uma reta que passa por uma posição dada em direção perpendicular.', solve: ['Ache a direção original, extraindo o centro da circunferência se ele for dado implicitamente.', 'Aplique a condição de perpendicularidade e use o ponto de passagem.'], distractors: 'Mantêm a direção antiga ou fixam o intercepto sem passar pelo ponto informado.' },
    ],
  },
};

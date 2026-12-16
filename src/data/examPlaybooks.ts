// Estratégia de prova por banca, escrita a partir das provas reais que estão
// no banco (Famerp 2022–2026: 400 objetivas e 100 discursivas) e do edital.
//
// Três tipos de afirmação convivem aqui, e não podem se confundir:
// - fato do edital (formato, número de questões, pontuação), com fonte em
//   studyBoardProfiles/boardExamStructure;
// - padrão observado nas provas do banco ("pilha caiu nos 5 anos");
// - método de treino, que é recomendação didática, não regra da banca.
// A incidência por capítulo NÃO é escrita aqui: ela sai das próprias provas
// em boardPriorities, para não haver número no texto que divirja do dado.

import type { CourseId } from '../lib/courses';

export interface PlaybookStep {
  title: string;
  text: string;
}

export interface SubjectPlaybook {
  subject: string;
  /** Como a banca cobra, observado nas provas do banco. */
  howItCharges: string[];
  /** Roteiro de resolução para o tipo de questão que mais aparece. */
  method: PlaybookStep[];
  traps: { trap: string; fix: string }[];
  /** Só nas matérias do 2º dia: o que a discursiva desta matéria cobra. */
  discursive?: { recurring: string[]; checklist: string[] };
}

export interface ExamPlaybook {
  board: string;
  /** O que decide a estratégia, em uma frase. */
  thesis: string;
  structure: string[];
  examDays: { label: string; plan: PlaybookStep[] }[];
  subjects: SubjectPlaybook[];
  /** Ausente em banca sem questões discursivas (UFMS): a aba vira só redação. */
  discursive?: { scoring: string; protocol: PlaybookStep[]; lostPoints: string[] };
  /**
   * Onde a banca pesa diferente para cada curso. A UFMS aplica pesos por curso
   * à nota de cada área, então o mesmo tempo de estudo rende notas diferentes
   * em Medicina e em Direito; a tela destaca o curso do perfil.
   */
  courseFocus?: { course: CourseId; title: string; points: string[] }[];
  essay: string[];
}

const famerp: ExamPlaybook = {
  board: 'Famerp',
  thesis: 'Biologia, Química e Física aparecem nos dois dias: 30 das 80 objetivas e as 20 discursivas. É nelas que a prova separa candidatos de Medicina, e é para elas que vai a maior parte do tempo de estudo.',
  structure: [
    '1º dia: 80 questões objetivas, 10 de cada componente: Português, Inglês, Matemática, Biologia, Química, Física, História e Geografia.',
    '2º dia: 20 questões discursivas só de Natureza (8 de Biologia, 6 de Química, 6 de Física) e a redação.',
    'Cada discursiva vale de 0 a 4 pontos: resposta parcial pontua, e item em branco é ponto entregue.',
    'A redação não exige proposta de intervenção; tese, argumentos explicados e uso da coletânea sem cópia são o que conta.',
  ],
  examDays: [
    {
      label: '1º dia — objetivas',
      plan: [
        { title: 'Primeira passada, sem travar', text: 'Resolva na ordem e pule a questão que passar de 3 minutos sem caminho claro. Marque com um sinal na prova e siga: uma questão travada custa o tempo de duas que você sabe.' },
        { title: 'Blocos de texto primeiro pelo enunciado', text: 'Português e Inglês vêm em blocos de 3 a 6 questões por texto. Leia as perguntas antes do texto; em Inglês, as respostas costumam seguir a ordem dos parágrafos.' },
        { title: 'Contas no rascunho organizado', text: 'Matemática e Física da Famerp têm contas curtas e contextualizadas. Escreva a fórmula antes do número: o erro de sinal e de unidade aparece no rascunho, não na cabeça.' },
        { title: 'Segunda passada nas marcadas', text: 'Volte às que pulou com o tempo que sobrou. Elimine alternativas absurdas antes de decidir entre duas.' },
        { title: 'Gabarito com folga', text: 'Reserve os 15 minutos finais para transcrever. Transcrever no fim, com pressa, é onde se perde questão já resolvida.' },
      ],
    },
    {
      label: '2º dia — discursivas e redação',
      plan: [
        { title: 'Redação primeiro ou por último, nunca no meio', text: 'Decida antes da prova. Começar pela redação garante o texto inteiro com cabeça fresca; deixá-la para o fim exige parar as discursivas na hora marcada. Mudar de ideia na hora é o que estoura o tempo.' },
        { title: 'Ritmo de 8 a 9 minutos por discursiva', text: 'Vinte questões com redação no mesmo dia não comportam 15 minutos em cada uma. Se uma passar de 12 minutos, escreva o que tem e volte depois.' },
        { title: 'Todos os itens com alguma resposta', text: 'Com nota de 0 a 4, o item com mecanismo certo e conta incompleta pontua. Branco não pontua nunca.' },
        { title: 'Rascunho em tópicos, resposta em 2 a 4 linhas', text: 'A banca não premia texto longo. Premia o termo técnico, o porquê e a conta com unidade, dentro do espaço.' },
        { title: 'Última volta nas unidades', text: 'Os 10 minutos finais vão para conferir unidade, sinal, equação balanceada e item esquecido. São os pontos mais baratos da prova.' },
      ],
    },
  ],
  subjects: [
    {
      subject: 'Biologia',
      howItCharges: [
        'Nas objetivas, cobre a Biologia inteira: cerca de 40 capítulos diferentes em 5 anos, quase todos uma vez só. Classificação e cladogramas e mecanismos da evolução são os que se repetem.',
        'Nas discursivas (8 por prova), genética cai todo ano, de 2 a 3 itens: Hardy-Weinberg, herança ligada ao X e ao Z, ligação gênica, herança quantitativa.',
        'Imunologia, fisiologia humana (rim, pâncreas, digestão, circulação) e fisiologia vegetal (estômatos) reaparecem com frequência, quase sempre a partir de um caso clínico ou notícia.',
      ],
      method: [
        { title: 'Ache o processo por trás do caso', text: 'O enunciado conta uma história (ponte de safena, terapia CAR-T, nematódeo em criptobiose). Pergunte: qual processo biológico explica isso?' },
        { title: 'Nomeie a estrutura e o mecanismo', text: 'Resposta que pontua tem o termo técnico: "células-guarda", "transporte ativo", "plasmócito".' },
        { title: 'Genética: escreva os genótipos antes de calcular', text: 'Monte o cruzamento com as letras. Calcule cada gene separado e multiplique. Separe probabilidade de "menino afetado" e de "filho ser menino e afetado".' },
        { title: 'Feche com a consequência', text: 'Termine dizendo o que acontece no organismo: "a urina fica mais concentrada", "o estômato fecha e a fotossíntese cai".' },
      ],
      traps: [
        { trap: '"A espécie desenvolveu X para sobreviver."', fix: 'É lamarckismo. O certo: a variação já existia e foi selecionada.' },
        { trap: 'Confundir homologia com analogia.', fix: 'Homólogo tem a mesma origem embrionária; análogo, a mesma função com origem diferente.' },
        { trap: 'Achar que o soro estimula anticorpos.', fix: 'O soro já é o anticorpo (imunidade passiva). A vacina é que estimula (ativa, com memória).' },
        { trap: 'Herança ligada ao Z tratada como ligada ao X.', fix: 'Em aves, o macho é ZZ e a fêmea ZW: a lógica do daltonismo se inverte entre os sexos.' },
      ],
      discursive: {
        recurring: ['Genética (todo ano)', 'Imunologia', 'Fisiologia humana', 'Fisiologia e reprodução vegetal', 'Ecologia a partir de notícia', 'Evolução e cladogramas'],
        checklist: ['Usei o termo técnico?', 'Expliquei o mecanismo, não só o nome?', 'Na genética, os genótipos estão escritos?', 'Respondi as duas partes do item?'],
      },
    },
    {
      subject: 'Química',
      howItCharges: [
        'Nas objetivas, soluções e diluições são o que mais se repete, seguidas de interações intermoleculares, separação de misturas, oxirredução e cinética.',
        'Nas discursivas (6 por prova), eletroquímica e orgânica caíram nos 5 anos: pilhas, ânodo de sacrifício, bafômetro; isomeria, esterificação, oxidação.',
        'Estequiometria com pureza e rendimento aparece todo ano, quase sempre num processo industrial ou num produto do cotidiano. Hess caiu de 2024 a 2026 e radioatividade em 2025 e 2026.',
      ],
      method: [
        { title: 'Escreva a equação balanceada', text: 'Toda conta de Química da Famerp parte dela. Sem a proporção certa, o resto está perdido.' },
        { title: 'Converta para mol, com a pureza já aplicada', text: 'Massa → mol do reagente puro. A pureza entra no começo; o rendimento entra no fim.' },
        { title: 'Pilha: decida cátodo e ânodo pelo potencial', text: 'Maior potencial de redução é o cátodo (redução, polo +). Escreva as duas semirreações e a global. ΔE° = E°(cátodo) − E°(ânodo), sem multiplicar pelo coeficiente.' },
        { title: 'Orgânica: justifique a isomeria pela estrutura', text: 'Cis-trans: dupla com dois ligantes diferentes em cada carbono. Óptica: carbono com quatro ligantes diferentes. Aponte o carbono no desenho.' },
      ],
      traps: [
        { trap: 'Multiplicar o E° pelo coeficiente da reação.', fix: 'O potencial é propriedade intensiva: não depende da quantidade.' },
        { trap: '"Ânodo é polo negativo" usado na eletrólise.', fix: 'Na pilha o ânodo é −; na eletrólise é +. O que não muda: ânodo é onde ocorre a oxidação.' },
        { trap: 'Temperatura em °C na equação dos gases.', fix: 'PV = nRT sempre em kelvin.' },
        { trap: 'Catalisador desloca o equilíbrio.', fix: 'Só acelera a chegada a ele. Kc muda apenas com a temperatura.' },
      ],
      discursive: {
        recurring: ['Pilhas e Nox (todo ano)', 'Orgânica: isomeria e reações (todo ano)', 'Estequiometria com pureza e rendimento', 'Lei de Hess', 'Equilíbrio e pH', 'Radioatividade'],
        checklist: ['Equação balanceada, com estados físicos?', 'Pureza no começo, rendimento no fim?', 'Indiquei cátodo, ânodo e semirreações?', 'Resultado com unidade?'],
      },
    },
    {
      subject: 'Física',
      howItCharges: [
        'Nas objetivas, hidrostática (densidade, pressão, empuxo) é o que mais se repete, seguida de movimento uniforme, calorimetria e física quântica básica.',
        'Nas discursivas (6 por prova), óptica, cinemática e dinâmica e termologia caíram nos 5 anos. Energia e quantidade de movimento e eletricidade aparecem em quase todos.',
        'As situações são concretas: escorregador, decolagem, quique da bola, salto ornamental, lanterna de LEDs. O trabalho é traduzir a cena em modelo físico.',
      ],
      method: [
        { title: 'Desenhe a cena e as forças', text: 'Um esboço com eixos e vetores decide o sinal de tudo que vem depois.' },
        { title: 'Escolha a lei antes da conta', text: 'Tem tempo? Cinemática. Tem velocidade e altura sem tempo? Energia. Tem choque? Quantidade de movimento.' },
        { title: 'Fórmula, substituição com unidade, resultado', text: 'É assim que a banca vê o processo. Conta solta perde ponto se o número final errar.' },
        { title: 'Confira a ordem de grandeza', text: 'Um carro a 300 m/s ou uma lente com foco de 20 m denunciam erro de unidade antes da banca.' },
      ],
      traps: [
        { trap: 'Usar a massa no tempo de queda.', fix: 'No lançamento horizontal, o tempo de queda só depende da altura.' },
        { trap: 'Esquecer a dilatação do recipiente.', fix: 'Dilatação aparente = dilatação do líquido − dilatação do recipiente.' },
        { trap: 'Aumento de área igual ao aumento linear.', fix: 'Se a lente aumenta A vezes o tamanho, a área aumenta A².' },
        { trap: 'Luz mais intensa arranca elétrons mais rápidos.', fix: 'Arranca mais elétrons. A energia de cada um depende da frequência.' },
      ],
      discursive: {
        recurring: ['Óptica (todo ano)', 'Cinemática e dinâmica (todo ano)', 'Termologia: dilatação, calorimetria, gases (todo ano)', 'Energia e colisões', 'Circuitos', 'Magnetismo'],
        checklist: ['Desenhei a situação?', 'Escrevi a fórmula antes do número?', 'Resultado com unidade do SI?', 'A ordem de grandeza faz sentido?'],
      },
    },
    {
      subject: 'Matemática',
      howItCharges: [
        'É a matéria mais concentrada: porcentagem caiu nos 5 anos; trigonometria no triângulo retângulo, estatística descritiva e função quadrática, em 4.',
        'Os problemas são contextualizados e as contas, curtas. A dificuldade está em montar a equação a partir do texto.',
      ],
      method: [
        { title: 'Traduza o texto em equação', text: 'Dê nome à incógnita e escreva a relação antes de calcular.' },
        { title: 'Porcentagem por fator', text: 'Aumento de i% multiplica por (1 + i); desconto, por (1 − i). Variações sucessivas multiplicam os fatores.' },
        { title: 'Máximo e mínimo pelo vértice', text: 'Lucro ou altura máxima: xᵥ = −b/2a e yᵥ = −Δ/4a.' },
        { title: 'Teste as alternativas quando a conta for longa', text: 'Substituir as opções na condição do problema costuma ser mais rápido que resolver do zero.' },
      ],
      traps: [
        { trap: 'Somar porcentagens sucessivas.', fix: '+10% e depois −10% dá 0,99: queda de 1%.' },
        { trap: 'Média de médias sem ponderar.', fix: 'Pondere pelo tamanho de cada grupo.' },
        { trap: 'Mediana sem ordenar os dados.', fix: 'Ordene antes; com quantidade par, faça a média dos dois centrais.' },
      ],
    },
    {
      subject: 'Português',
      howItCharges: [
        'Interpretação domina: pressuposto e subentendido e figuras de linguagem caíram em 4 dos 5 anos, sempre pedindo o efeito de sentido no texto.',
        'Em literatura, Arcadismo e Parnasianismo aparecem mais que as outras escolas, com poema para reconhecer a estética.',
        'Sintaxe vem aplicada ao texto: orações adverbiais, regência, vozes verbais.',
      ],
      method: [
        { title: 'Volte ao trecho citado', text: 'Toda alternativa precisa estar apoiada numa passagem. Se não encontrar a passagem, a alternativa extrapola.' },
        { title: 'Pergunte pelo efeito, não pelo nome', text: 'A figura importa pelo que ela faz no texto: ironiza, intensifica, suaviza.' },
        { title: 'Reconheça a escola por três marcas', text: 'Arcadismo: natureza convencional, pastores, razão. Parnasianismo: forma fixa, rima rica, objetividade.' },
      ],
      traps: [
        { trap: 'Escolher a alternativa verdadeira no mundo, mas ausente do texto.', fix: 'Na interpretação, só vale o que o texto diz ou pressupõe.' },
        { trap: 'Antítese e paradoxo trocados.', fix: 'Antítese opõe palavras; paradoxo afirma juntas ideias contraditórias.' },
      ],
    },
    {
      subject: 'Inglês',
      howItCharges: [
        'Blocos de textos de ciência e saúde: tecnologia digital, calorias e energia, gases de efeito estufa, cérebro, probióticos. As perguntas vêm em português.',
        'Quase tudo é compreensão: a resposta está no texto, em geral na ordem das perguntas.',
      ],
      method: [
        { title: 'Perguntas antes do texto', text: 'Saiba o que procurar e leia só o parágrafo necessário.' },
        { title: 'Atenção aos conectivos', text: 'However, although, whereas, thus, unless mudam o sentido da frase inteira.' },
        { title: 'Grau de certeza do texto', text: 'May, might e suggest indicam possibilidade. A alternativa que afirma com certeza o que o texto só sugere está errada.' },
      ],
      traps: [
        { trap: 'Falsos cognatos.', fix: 'Actually = na verdade; eventually = finalmente; pretend = fingir; sensible = sensato.' },
      ],
    },
    {
      subject: 'História',
      howItCharges: [
        'Guerra Fria caiu em 4 dos 5 anos. Brasil Colônia (montagem da colonização e mineração) e Alta Idade Média, em 3.',
        'A questão parte de documento ou texto de historiador e pede relação de causa ou consequência, não data.',
      ],
      method: [
        { title: 'Situe o documento', text: 'Quem escreve, quando e para quem. A alternativa certa respeita o contexto do documento.' },
        { title: 'Procure a relação pedida', text: 'Causa, consequência, permanência ou ruptura: a pergunta diz qual.' },
      ],
      traps: [
        { trap: 'Anacronismo: julgar o passado com conceitos de hoje.', fix: 'Desconfie de alternativa que atribui ao período uma ideia que ele não tinha.' },
        { trap: '"Na Guerra Fria, EUA e URSS se enfrentaram diretamente."', fix: 'O confronto foi indireto, em conflitos periféricos e na corrida armamentista.' },
      ],
    },
    {
      subject: 'Geografia',
      howItCharges: [
        'Espaço agrário brasileiro, geologia e geomorfologia e desafios ambientais caíram em 3 dos 5 anos. Cartografia aparece quase todo ano.',
        'Mapas, gráficos e tabelas são o ponto de partida: a questão pede para ler a representação e relacionar com o processo.',
      ],
      method: [
        { title: 'Leia legenda, escala e fonte primeiro', text: 'Metade das alternativas erradas contradiz a legenda.' },
        { title: 'Ligue o dado ao processo', text: 'Fronteira agrícola, urbanização, erosão: diga que processo explica o que o mapa mostra.' },
      ],
      traps: [
        { trap: 'Escala 1:100.000 "maior" que 1:10.000.', fix: 'Quanto maior o denominador, menor a escala e menor o detalhe.' },
        { trap: 'Floresta exuberante como prova de solo fértil.', fix: 'Na Amazônia, a fertilidade está no ciclo rápido da serapilheira, não no solo.' },
      ],
    },
  ],
  discursive: {
    scoring: 'Cada questão vale de 0 a 4 pontos. A nota parcial existe: ela premia quem nomeia o conceito, justifica e mostra a conta, mesmo que o número final erre.',
    protocol: [
      { title: 'Ache o dado escondido', text: 'A Famerp põe no texto de apoio o dado decisivo: massa molar, potencial, meia-vida, frequência. Sublinhe antes de começar.' },
      { title: 'Sublinhe o verbo de comando', text: 'Cite pede o nome; explique pede o mecanismo; justifique pede o porquê; calcule pede a conta; escreva a equação pede a equação balanceada.' },
      { title: 'Responda item por item', text: 'Escreva "a)" e "b)" separados. Se o item pede duas coisas, as duas aparecem.' },
      { title: 'Termo técnico e porquê', text: 'Nomear sem justificar costuma valer metade.' },
      { title: 'Conta completa', text: 'Fórmula, substituição com unidades, resultado com unidade e algarismos coerentes.' },
    ],
    lostPoints: [
      'Escrever sobre o tema em vez de responder a pergunta.',
      'Deixar item em branco.',
      'Resultado sem unidade, equação sem balancear, isomeria sem justificar.',
      'Resposta fora do espaço ou ilegível.',
    ],
  },
  essay: [
    'Tese clara já no primeiro parágrafo.',
    'Duas razões explicadas e amarradas ao tema, não só citadas.',
    'Coletânea usada como apoio, sem cópia de trechos.',
    'Proposta de intervenção não é exigida.',
    'Uma redação por semana com correção no ateliê, sempre com o tempo controlado.',
  ],
};

// UFMS: escrita a partir das oito provas no banco (2019–2026, 453 objetivas,
// Inglês como língua estrangeira) e do Edital 344/2026 com o conteúdo
// programático do Edital 295/2026. Não há discursivas: a prova é um dia só,
// com 60 objetivas e a redação.
const ufms: ExamPlaybook = {
  board: 'UFMS',
  thesis: 'Prova de um dia, sem discursivas: cada área vira um escore padronizado e o curso decide o peso. Em Medicina, Natureza vale três vezes Matemática; em Direito, Natureza vale metade das outras áreas. Estude onde o seu curso pesa, sem deixar área abaixo da média.',
  structure: [
    'Dia único, 5 horas: 60 objetivas de cinco alternativas, 15 por área (Linguagens, Humanas, Natureza, Matemática), 2 pontos cada, mais a redação.',
    'Linguagens: 5 de Inglês (ou Espanhol) e 10 de Português e Literatura. Natureza: cerca de 5 de cada ciência. Humanas: História é a maior parte, com Geografia, Sociologia e, raramente, Filosofia.',
    'Cada área vira escore padronizado: 500 é a média dos inscritos e 100 pontos, um desvio padrão. A nota final é a média ponderada pelos pesos do curso.',
    'Redação dissertativo-argumentativa de 15 a 30 linhas, de 0 a 1000, peso 2 nos dois cursos. Fuga do tema ou do tipo dissertativo-argumentativo leva a 100.',
    'Mato Grosso do Sul aparece em toda a prova: cerca de uma questão em sete usa contexto regional (Pantanal, Bonito, Campo Grande, tereré, história do estado).',
  ],
  examDays: [
    {
      label: 'Dia da prova — 60 objetivas e redação em 5 horas',
      plan: [
        { title: 'Decida a ordem antes de entrar', text: 'O caderno abre com Linguagens e Matemática e termina em Natureza e Humanas. Comece pela área que mais pesa no seu curso (Natureza, em Medicina) enquanto a cabeça está fresca, ou pela redação, se ela costuma ser o seu gargalo. Mudar de plano na hora é o que estoura o tempo.' },
        { title: 'Reserve 75 a 90 minutos para a redação', text: 'Planejamento, rascunho e passagem a limpo de 15 a 30 linhas não cabem em 40 minutos. Sobram cerca de 3 minutos por objetiva, contando a transcrição do gabarito.' },
        { title: 'Primeira passada sem travar', text: 'Pule a questão que passar de 4 minutos sem caminho claro e marque no caderno. As provas da UFMS misturam questões curtas de reconhecimento com problemas longos de Matemática e Física: as curtas pagam o tempo das longas.' },
        { title: 'Texto antes das alternativas nas de leitura', text: 'Português, Inglês e Humanas partem de textos longos, às vezes com duas ou três questões no mesmo texto. Leia as perguntas do bloco, depois o texto uma vez só.' },
        { title: 'Nunca deixe em branco', text: 'Não há desconto por erro. Na última volta, elimine o que puder e marque todas.' },
        { title: 'Gabarito com folga', text: 'Transcreva com 15 minutos de sobra. A redação também precisa estar na folha definitiva, com caneta azul ou preta.' },
      ],
    },
  ],
  courseFocus: [
    {
      course: 'medicina',
      title: 'Medicina: pesos RED 2 · MAT 1 · LIN 2 · HUM 2 · NAT 3',
      points: [
        'Natureza responde por 30% da nota final e Matemática por só 10%. Com desvios parecidos entre as áreas, um acerto a mais em Natureza rende cerca de três vezes um acerto a mais em Matemática.',
        'Por isso Biologia, Química e Física são a prioridade de estudo, apesar de serem só 15 das 60 questões. Química cobra sempre modelos atômicos, equilíbrio, funções orgânicas e estequiometria; Física, hidrostática e energia.',
        'Matemática é a área com mais questões repetidas por capítulo e a que menos pesa: treine os campeões (sólidos de revolução, estatística, retas, porcentagem) e não vá além disso antes de Natureza estar forte.',
        'Redação, Linguagens e Humanas pesam 2 cada: juntas são 60% da nota. Cair abaixo de 500 em qualquer uma delas custa mais do que um bom escore em Matemática repõe.',
      ],
    },
    {
      course: 'direito',
      title: 'Direito: pesos RED 2 · MAT 2 · LIN 2 · HUM 2 · NAT 1',
      points: [
        'Redação, Matemática, Linguagens e Humanas pesam 2 cada, e Natureza pesa 1: só 11% da nota. Com desvios parecidos, um acerto em Natureza rende metade de um acerto em qualquer outra área.',
        'Humanas e Linguagens são o centro do curso e da prova: História (Brasil Colônia, Império, Era Vargas, Guerra Fria, Renascimento), Geografia ambiental e de MS, interpretação e literatura com as obras indicadas.',
        'Matemática pesa tanto quanto Linguagens: não dá para abandoná-la. Os capítulos que voltam todo ano (sólidos de revolução, estatística, retas, porcentagem, proporção) bastam para tirar escore acima da média.',
        'A redação pesa 2 e desempata. Em Direito, argumentação e norma padrão são o dia a dia da carreira e da prova: uma redação semanal com correção vale mais que um capítulo novo de Física.',
      ],
    },
  ],
  subjects: [
    {
      subject: 'Matemática',
      howItCharges: [
        'É a área com mais repetição: sólidos de revolução caíram em 6 das 8 provas; estatística descritiva e posição relativa entre retas, em 5; razão e proporção, porcentagem, equações polinomiais e modelagem exponencial, em 4.',
        'As situações são regionais e concretas: o monumento da UFMS, a pista do velódromo, a escultura girando em torno de um eixo, o terreno que valoriza, a fazenda dividida por condições.',
        'Muitas questões juntam dois conteúdos: trigonometria com área, sistema linear com matriz, logaritmo com juros.',
      ],
      method: [
        { title: 'Desenhe antes de calcular', text: 'Sólido de revolução: desenhe a figura que gira e o sólido que ela gera. Geometria analítica: marque centro, raio e retas no plano. Metade dos erros está na figura, não na conta.' },
        { title: 'Traduza o texto em equação', text: 'Dê nome a cada incógnita e escreva as relações do enunciado antes de resolver. Nos sistemas de compra e venda, a soma de um item de cada costuma isolar uma incógnita.' },
        { title: 'Estatística: ordene os dados', text: 'Moda, média e mediana vêm juntas quase sempre. Ordene primeiro; com quantidade par, a mediana é a média dos dois centrais.' },
        { title: 'Teste as alternativas', text: 'Em equação polinomial, sistema ou raiz, substituir as opções costuma ser mais rápido que resolver do zero.' },
      ],
      traps: [
        { trap: 'Usar a geratriz como altura do cone.', fix: 'Altura, raio e geratriz formam um triângulo retângulo; no cone equilátero, a geratriz é o diâmetro da base.' },
        { trap: 'Somar porcentagens sucessivas.', fix: 'Multiplique os fatores: +10%, +8% e −50% dão 1,10 · 1,08 · 0,50.' },
        { trap: 'Esquecer o módulo na distância de ponto a reta.', fix: 'd = |ax₀ + by₀ + c| / √(a² + b²): distância nunca é negativa.' },
        { trap: 'Inverter a desigualdade só em logaritmo de base maior que 1.', fix: 'Com base entre 0 e 1, o logaritmo é decrescente: ao tirar o log, a desigualdade se inverte.' },
      ],
    },
    {
      subject: 'Português',
      howItCharges: [
        'Interpretação e coesão dominam: fatores de textualidade caíram em 6 das 8 provas. Quase toda questão de gramática é sobre o efeito de um recurso no texto (pronome que retoma, conectivo, tempo verbal).',
        'A literatura de Mato Grosso do Sul está em quase toda prova: Manoel de Barros, Raquel Naveira (A fiandeira), Rubenio Marcelo, Emmanuel Marinho. Poesia brasileira contemporânea caiu em 4 provas.',
        'As obras de leitura obrigatória do Vestibular 2027 são I-Juca-Pirama, Contos fluminenses, Primeiras estórias, Úrsula, Água funda e A fiandeira. A prova de 2026 trouxe Água funda e A fiandeira.',
        'Textos digitais (blog, meme, charge, gêneros de internet) e variação linguística aparecem com frequência, sempre sem preconceito linguístico.',
      ],
      method: [
        { title: 'Volte ao trecho citado', text: 'A UFMS indica parágrafo e período ("no 3º período do fragmento"). Releia exatamente aquele trecho antes de julgar a alternativa.' },
        { title: 'Ache o referente', text: 'Pronome relativo, "mesmo", "sua": pergunte a que termo cada um se refere pelo sentido, não pela proximidade.' },
        { title: 'Explique o efeito do recurso', text: 'Reticências, gerúndio, ponto e vírgula, futuro do pretérito: a pergunta quer o efeito de sentido, não só o nome.' },
        { title: 'Leia as obras indicadas', text: 'Saber narrador, foco e tema de cada obra resolve a questão literária. Os textos regionais pedem análise da linguagem e da identidade sul-mato-grossense.' },
      ],
      traps: [
        { trap: 'Futuro do pretérito sempre como hipótese.', fix: 'Em narrativa histórica, ele marca fato posterior ao momento narrado e já acontecido.' },
        { trap: 'Chamar fala regional ou caipira de erro.', fix: 'A UFMS trata variação como identidade. Alternativa que fala em "corrigir" ou "adequar ao modelo urbano" costuma estar errada.' },
        { trap: 'Vírgula antes de "que" sempre indica explicativa.', fix: 'Em enumeração de adjetivas, a vírgula separa restritivas coordenadas.' },
        { trap: 'Confundir neologismo com regionalismo.', fix: 'Palavra regional existente (jirau, coité) não é neologismo; neologismo é criação do autor (sub-valentões).' },
      ],
    },
    {
      subject: 'Inglês',
      howItCharges: [
        'Os 5 itens alternam compreensão e gramática: tecnologia digital (4 provas), discriminação e minorias, contos e biografias. Textos de MS em inglês também aparecem (Manoel de Barros, artistas de Campo Grande, indígenas de Dourados).',
        'Gramática aplicada ao texto: tempo verbal predominante (simple past e present perfect), classes de palavras (preposição, conjunção, adjetivo) e referência pronominal.',
        'Enunciados ora em inglês, ora em português, com alternativas que muitas vezes são traduções inteiras de um trecho.',
      ],
      method: [
        { title: 'Tradução: confira os pontos críticos', text: 'Número (hundreds, thousands), modal (may = pode), falso cognato e o termo técnico. Elimine a alternativa que erra um deles.' },
        { title: 'Tempo verbal: ache o verbo principal', text: 'Particípio usado como adjetivo (located, enriched, suffering) não é o verbo da oração.' },
        { title: 'Referência: siga o pronome', text: 'It, their, his: volte à frase e confira quem pratica ou possui.' },
      ],
      traps: [
        { trap: 'Datas e simple past.', fix: 'Data definida (In 1995) pede simple past; "since" e "for" com período aberto pedem present perfect.' },
        { trap: 'Had to como past perfect.', fix: 'Had to é o passado de have to (ter de); past perfect é had + particípio.' },
      ],
    },
    {
      subject: 'Biologia',
      howItCharges: [
        'Cinco questões por prova, muito espalhadas: ecologia (4 provas), membranas, histologia vegetal, genética mendeliana e interação gênica, imunologia e evolução.',
        'Exemplos de MS são frequentes: onça-pintada, Pantanal, mandioca, tereré, rio Paraguai.',
      ],
      method: [
        { title: 'Nomeie o processo', text: 'Pergunte qual estrutura ou relação ecológica explica a situação e procure o termo técnico nas alternativas.' },
        { title: 'Genética com genótipos escritos', text: 'Escreva os genótipos dos pais antes de calcular. Em epistasia, lembre as proporções 12:3:1 e 9:3:4.' },
      ],
      traps: [
        { trap: 'Mandioca como tubérculo.', fix: 'É raiz tuberosa; tubérculo é caule (batata-inglesa).' },
        { trap: 'Mitocôndria fazendo fermentação.', fix: 'A fermentação ocorre no citosol; a mitocôndria faz respiração aeróbia.' },
      ],
    },
    {
      subject: 'Química',
      howItCharges: [
        'Evolução dos modelos atômicos caiu em 5 das 8 provas. Deslocamento de equilíbrio, reconhecimento de funções orgânicas e cálculo estequiométrico, em 4.',
        'Os contextos são do cotidiano e da região: tereré e erva-mate, chuva ácida, ozônio em piscinas, combustíveis.',
      ],
      method: [
        { title: 'Equação balanceada primeiro', text: 'Toda conta parte dela. Em gases nas CNTP, use 22,4 L/mol e aplique o rendimento no fim.' },
        { title: 'Le Chatelier pelo que muda', text: 'Retirar produto desloca para a direita; pressão favorece o lado com menos mols de gás; catalisador e sólido não deslocam.' },
        { title: 'Funções orgânicas pelo átomo vizinho', text: 'OH ligado direto a anel aromático é fenol; OH em C=C fora do anel aromático (furaneol, ácido ascórbico) é enol; C=O ligado a N é amida; C=O na ponta é aldeído.' },
      ],
      traps: [
        { trap: 'Achar que o catalisador aumenta o produto.', fix: 'Ele só acelera os dois sentidos; a composição de equilíbrio não muda.' },
        { trap: 'Chamar a carbonila da amida de cetona.', fix: 'Se o C=O está ligado a nitrogênio, a função é amida.' },
      ],
    },
    {
      subject: 'Física',
      howItCharges: [
        'Hidrostática (densidade, pressão, empuxo) caiu em 4 provas; trabalho e energia potencial, em 3. Ondas, colisões e dilatação aparecem a cada dois anos.',
        'As situações são práticas e muitas vezes regionais: o Paliteiro da UFMS, a boia, a prensa, o ciclista do MTB, a corrida da UFMS.',
      ],
      method: [
        { title: 'Escolha a lei pela pergunta', text: 'Flutuação: empuxo igual ao peso. Altura e velocidade sem tempo: energia. Disparo ou choque: quantidade de movimento.' },
        { title: 'Unidades antes da conta', text: 'km/h para m/s (÷ 3,6), cm³ para L, MHz para Hz. Grande parte dos distratores é a conta certa com a unidade errada.' },
      ],
      traps: [
        { trap: 'Densidade da mistura como média simples.', fix: 'Some as massas e some os volumes; depois divida.' },
        { trap: 'Esquecer que a alavanca multiplica a força antes da prensa.', fix: 'Aplique as duas razões em sequência.' },
      ],
    },
    {
      subject: 'História',
      howItCharges: [
        'Brasil Colônia (montagem, mineração, interiorização com as monções) e Império são a base. Renascimento e Guerra Fria caíram em 4 provas; América espanhola e América no século XIX, em 3.',
        'A história de Mato Grosso do Sul está em quase todas as provas: monções, fazenda Camapuã, estado de Maracaju (1932), Matte Larangeira, Guerra do Paraguai, divisão do estado.',
        'Os textos de apoio são documentos ou historiadores; a pergunta pede causa, consequência ou contexto, raramente data.',
      ],
      method: [
        { title: 'Situe o texto no tempo', text: 'Quem escreve e quando. Muitas alternativas erram por anacronismo (instituição de um século atribuída a outro).' },
        { title: 'Monte a linha do tempo de MS', text: 'Monções (séc. XVIII) → Guerra do Paraguai (1864–1870) → Matte Larangeira → estado de Maracaju (1932) → criação de MS (1977). Questões regionais cobram essa ordem.' },
      ],
      traps: [
        { trap: 'Achar que Vargas criou o estado de Maracaju.', fix: 'Maracaju nasceu do apoio do sul de MT à Revolução de 1932, contra Vargas, e acabou com ela.' },
        { trap: 'Guaranis como "índios cavaleiros".', fix: 'Os cavaleiros do Pantanal eram os Guaikuru (Mbayá).' },
      ],
    },
    {
      subject: 'Geografia',
      howItCharges: [
        'Políticas ambientais brasileiras caíram em 5 das 8 provas (SNUC, licenciamento, zoneamento ecológico-econômico); desafios ambientais do século XXI, em 4.',
        'Clima (climogramas, Köppen), cartografia (escala, coordenadas, GNSS) e o espaço agrário aparecem quase todo ano, muitas vezes com Bonito, o Pantanal e o rio Paraguai.',
      ],
      method: [
        { title: 'Leia a representação', text: 'Climograma: barra é chuva (eixo da direita), linha é temperatura. Escala: converta tudo para centímetros.' },
        { title: 'Saiba os instrumentos ambientais', text: 'SNUC (Proteção Integral × Uso Sustentável), licenciamento (LP, LI, LO), ZEE, logística reversa: a pergunta descreve um deles e pede o nome.' },
      ],
      traps: [
        { trap: 'Parque Nacional como Uso Sustentável.', fix: 'Parque Nacional é Proteção Integral; turismo é uso indireto.' },
        { trap: 'Converter km em metros na escala.', fix: 'A medida do mapa está em cm: 1 km = 100.000 cm.' },
      ],
    },
    {
      subject: 'Sociologia',
      howItCharges: [
        'Duas questões por prova, em média: movimentos sociais, identidade e diferença, cultura e etnocentrismo, trabalho (toyotismo), Comte e o positivismo.',
        'Os temas se ligam à realidade de MS: povos indígenas, Lei 11.645 (história afro-brasileira e indígena), Dia da Consciência Negra.',
      ],
      method: [
        { title: 'Ligue o conceito ao autor', text: 'Física social e leis invariáveis: Comte. Fato social: Durkheim. Ação social: Weber. Modo de produção: Marx.' },
      ],
      traps: [
        { trap: 'Integração "pacífica" de africanos e indígenas.', fix: 'As alternativas que suavizam escravidão e aculturação costumam estar erradas; a UFMS cobra resistência e desigualdade.' },
      ],
    },
  ],
  essay: [
    'Correção em cinco tópicos de 0 a 200 (Edital 295/2026): adequação temática; organização e progressão textual; estrutura do texto dissertativo-argumentativo; coesão e coerência; norma padrão.',
    'Fugir do tema ou do tipo dissertativo-argumentativo leva a 100 pontos, sem avaliar os outros tópicos. Texto só expositivo não basta: é preciso tese e argumentos que busquem a adesão do leitor.',
    'Zera e elimina: menos de 15 ou mais de 30 linhas, cópia predominante da coletânea, texto com preconceito, identificação na folha.',
    'O nível mais alto do tópico 1 pede autoria; argumento de senso comum fica nos níveis baixos.',
    'Proposta de intervenção não é exigida pelo edital.',
    'Uma redação por semana com correção no ateliê, cronometrada dentro dos 75 a 90 minutos reservados para ela no dia.',
  ],
};

// Fuvest: escrita para a 2ª fase, a partir do Guia de Provas 2027 (regras,
// critérios da redação, nota final), do Guia de Carreiras 2027 (Direito faz
// G-H-M; Medicina, B-F-Q) e dos cadernos de 2023 a 2026. As contagens de
// "como cobra" são do recorte de Direito: as 10 de Português e as quatro
// primeiras de Geografia, História e Matemática de cada ano.
const fuvest: ExamPlaybook = {
  board: 'Fuvest',
  thesis: 'A 2ª fase vale dois terços da nota final e é toda discursiva: 22 questões de 0 a 5 e uma redação. Quem chega a ela já passou do corte; a vaga se decide em escrever a resposta que a banca procura, item por item, nas disciplinas da carreira.',
  structure: [
    '1ª fase (01/11/2026): 80 objetivas de Conhecimentos Gerais, 1 ponto cada. Passa quem fica até 4 vezes o número de vagas da carreira e acerta pelo menos 24 (30%).',
    '2ª fase, 1º dia (06/12/2026, até 4 h): 10 discursivas de Português — interpretação, gramática e literatura da lista obrigatória — valendo 50 pontos, e a redação, valendo outros 50.',
    '2ª fase, 2º dia (07/12/2026, até 4 h): 12 discursivas das disciplinas da carreira, valendo 100 pontos. Direito: Geografia, História e Matemática, 4 de cada. Medicina: Biologia, Física e Química, 4 de cada.',
    'Cada questão vale de 0 a 5; o total de cada dia é convertido para 100. Nota final = (F1 + D1 + D2) / 3, com as três notas na base 100: os dois dias da 2ª fase são dois terços da nota.',
    'Elimina: nota zero na redação ou errar todas as questões de um dos dias. Questão com cálculo precisa da resolução na folha; só o resultado não basta.',
  ],
  examDays: [
    {
      label: '1º dia — 10 de Português e a redação, em até 4 horas',
      plan: [
        { title: 'Redação com tempo reservado', text: 'A redação vale tanto quanto as 10 questões juntas (50 pontos cada bloco). Reserve 1h30 para ela, contando escolha da proposta, planejamento e passagem a limpo, e não deixe que as questões comam esse tempo.' },
        { title: 'Marque a proposta escolhida', text: 'A folha pede que você indique qual das propostas fez. Sem a marcação, a redação vale zero — e zero na redação elimina. Faça isso antes de escrever a primeira linha.' },
        { title: 'Cerca de 12 minutos por questão', text: 'As 10 questões de Português têm dois itens curtos cada. Responda em 3 a 6 linhas por item, com o trecho do texto que sustenta a resposta.' },
        { title: 'Literatura pelas obras da lista', text: 'Metade das questões costuma partir de uma obra da lista obrigatória, às vezes comparada com outro texto. Quem leu responde pelo enredo e pelos personagens; quem não leu, só pelo trecho, e perde o item que pede a obra inteira.' },
        { title: 'Folha definitiva sem rasura', text: 'A folha da redação não é trocada se rasurar. Rascunho primeiro, passagem a limpo com caneta azul ou preta, e conferência das linhas antes de entregar.' },
      ],
    },
    {
      label: '2º dia — 12 discursivas da carreira, em até 4 horas',
      plan: [
        { title: '20 minutos por questão', text: 'São 12 questões de três itens em 240 minutos. Se uma passar de 25 minutos, escreva o que tem em cada item e siga: item em branco é ponto entregue, e a nota vai de 0 a 5.' },
        { title: 'Comece pela disciplina mais segura', text: 'As quatro questões de cada disciplina vêm juntas. Começar pela que você domina dá ritmo e garante pontos antes de enfrentar a mais difícil.' },
        { title: 'Leia o material antes dos itens', text: 'Quase toda questão traz texto, mapa, gráfico, imagem ou tabela. O item (a) costuma pedir leitura direta do material; (b) e (c) pedem o conhecimento que explica o que ele mostra.' },
        { title: 'Conta inteira na folha', text: 'Em Matemática a resolução é obrigatória. Escreva a equação, a substituição e o resultado, e responda à pergunta com a unidade ou a frase final.' },
        { title: 'Última volta nos verbos', text: 'Nos 15 minutos finais, confira se "cite dois", "explique" e "justifique" foram atendidos: dois exemplos quando pede dois, um porquê quando pede justificar.' },
      ],
    },
  ],
  courseFocus: [
    {
      course: 'direito',
      title: 'Direito: Português, redação e G-H-M',
      points: [
        'O 2º dia de Direito tem Geografia, História e Matemática, 4 questões de cada (G01–G04, H01–H04, M01–M04). Biologia, Física e Química não aparecem na 2ª fase da carreira.',
        'Matemática vale tanto quanto História ou Geografia: um terço do 2º dia. Probabilidade caiu nos quatro anos; porcentagem e juros, funções e geometria com trigonometria se revezam. Treine resolução escrita, não só o resultado.',
        'Em Geografia e História a resposta é texto curto com conceito e exemplo. A banca pede "cite", "explique", "relacione": um exemplo concreto (lugar, data, lei, processo) separa a resposta completa da genérica.',
        'O 1º dia pesa para todas as carreiras, mas em Direito leitura e argumentação são a própria profissão: as 10 de Português e a redação são metade da 2ª fase.',
      ],
    },
    {
      course: 'medicina',
      title: 'Medicina: Português, redação e B-F-Q',
      points: [
        'O 2º dia de Medicina tem Biologia, Física e Química, 4 questões de cada. Os protocolos de resolução da Fuvest e as discursivas de Biologia, Física e Química do banco cobrem esse dia.',
        'O 1º dia é o mesmo de Direito: 10 de Português, com literatura da lista, e a redação. Ele vale um terço da nota final, tanto quanto o dia das ciências.',
        'Física e Química pedem a conta inteira na folha; Biologia, o mecanismo com o termo técnico.',
      ],
    },
  ],
  subjects: [
    {
      subject: 'Português',
      howItCharges: [
        'Literatura da lista obrigatória em cerca de metade das 10 questões, quase sempre com um trecho da obra comparado a outro texto, imagem ou crítica: em 2026, Nebulosas com Carl Sagan, Canção para ninar menino grande com As meninas, Memórias de Martha com Antonio Candido, Opúsculo humanitário com duas imagens de escola.',
        'Texto multimodal todo ano — charge, tirinha, anúncio, fotografia —, com um item sobre a relação entre imagem e palavra e outro sobre o recurso de linguagem (metáfora, metonímia, hipérbole, ironia, ambiguidade).',
        'Gramática a serviço do sentido: formação de palavras (neologismos, sufixos, "necropolítica", "fluviante"), reescrita mantendo o sentido ou a correlação verbal, valor de conectivos (adversativo, concessivo), função sintática.',
        'A lista do ciclo 2027 tem 9 obras de autoras: Opúsculo Humanitário, Nebulosas, Memórias de Martha, Caminho de Pedras, A Paixão Segundo G.H., Geografia (Sophia de Mello Breyner), Balada de Amor ao Vento, Canção para Ninar Menino Grande e A Visão das Plantas. Em 2028 saem Opúsculo Humanitário e Caminho de Pedras e entram Conselhos à Minha Filha e João Miguel; em 2029 saem Memórias de Martha, A Paixão Segundo G.H. e Balada de Amor ao Vento e entram Dom Casmurro, Nós Matamos o Cão Tinhoso! e Incidente em Antares.',
      ],
      method: [
        { title: 'Comando antes do texto', text: 'Leia os dois itens antes do texto. Eles dizem o que procurar: um recurso, uma comparação, uma transformação gramatical.' },
        { title: 'Resposta com prova', text: 'Toda afirmação sobre o texto vem com o trecho que a sustenta, entre aspas. A banca pede "justifique com fragmentos" com frequência, e mesmo quando não pede o trecho mostra que a leitura não é chute.' },
        { title: 'Obra inteira, não só o trecho', text: 'Quando o item cita a obra ("na antologia", "no romance"), a resposta precisa de algo de fora do trecho: o destino do personagem, outro poema, o contexto. É o que diferencia quem leu.' },
        { title: 'Gramática: nomeie e explique o efeito', text: 'Diga o nome do processo (derivação sufixal, inversão, concessão) e o efeito de sentido que ele produz ali. Só o nome vale metade.' },
      ],
      traps: [
        { trap: 'Parafrasear o trecho em vez de interpretar.', fix: 'Repetir o texto com outras palavras não responde "explique". Diga o que o trecho significa e por quê.' },
        { trap: 'Responder um item só quando ele pede dois elementos.', fix: '"Indique dois", "aponte uma semelhança e uma diferença": conte os elementos pedidos e entregue todos.' },
        { trap: 'Tratar a obra da lista pelo resumo da internet.', fix: 'As questões comparam trechos e pedem detalhes do enredo. Releia as obras curtas e as cenas centrais das longas.' },
        { trap: 'Reescrita que muda o sentido.', fix: 'Na transformação gramatical, confira tempo, modo e relação lógica da frase original antes de entregar.' },
      ],
      discursive: {
        recurring: ['Obras da lista comparadas a outro texto', 'Charge, tirinha e anúncio', 'Formação de palavras e neologismos', 'Figuras de linguagem com efeito', 'Reescrita mantendo o sentido', 'Variação e registro da língua'],
        checklist: ['Usei trecho do texto como prova?', 'Disse o efeito de sentido, não só o nome do recurso?', 'Entreguei todos os elementos pedidos?', 'Trouxe algo da obra inteira quando o item pede?'],
      },
    },
    {
      subject: 'Geografia',
      howItCharges: [
        'Ambiente e clima em três dos quatro anos: microplásticos e a enchente das monções no Paquistão (2023), Antropoceno (2024), elevação do mar em Tuvalu e manguezais (2026).',
        'Geopolítica e recursos: BRICS (2024), minerais da República Democrática do Congo e o acordo China–Irã (2025), a energia consumida pelos centros de dados (2026).',
        'Brasil pelo território e pela população: segurança alimentar (2023), comunidade tradicional e crescimento da população (2024), Calçada do Lorena na Serra do Mar e a rodovia Rio–Santos sobre terras quilombolas (2025), saneamento em São Paulo (2026).',
        'Leitura de material: toda questão traz mapa, gráfico, imagem de satélite ou tabela, e um dos itens pede para ler o que ele mostra (projeção de Mercator em 2023, mapa de quilombos em 2025, estações de esgoto em 2026).',
        'Os itens seguem a escada "conceitue ou identifique", "cite duas causas ou consequências", "explique uma medida": a última quase sempre pede uma ação de mitigação.',
      ],
      method: [
        { title: 'Conceito em uma frase', text: 'Quando o item pede "conceitue", dê a definição técnica curta (segurança alimentar, BRICS, taxa geométrica de crescimento) antes de exemplificar.' },
        { title: 'Leia o material com números', text: 'Cite o dado do gráfico ou o padrão do mapa na resposta ("três estações acima de 900 mil habitantes, todas na capital"). Mostra que a leitura foi feita.' },
        { title: 'Causa, processo, consequência', text: 'Explicar é ligar o fato ao processo que o produz e ao efeito que ele tem. Uma palavra solta ("aquecimento global") não explica.' },
        { title: 'Medida com agente', text: 'Ao propor mitigação, diga quem faz o quê: governo, população, acordo internacional. Medida sem agente fica genérica.' },
      ],
      traps: [
        { trap: 'Responder "cite dois" com um exemplo e um sinônimo dele.', fix: 'Os dois precisam ser distintos: perda de moradia e salinização da água, não "inundação" e "alagamento".' },
        { trap: 'Explicar fenômeno climático sem o mecanismo atmosférico.', fix: 'Diga o sistema (monção, ZCIT, massa de ar) e o que ele faz, não só "choveu muito".' },
        { trap: 'Mercator como projeção "errada".', fix: 'Ela preserva ângulos (conforme), útil à navegação, e distorce áreas nas altas latitudes. A resposta pede a distorção, não um julgamento.' },
      ],
      discursive: {
        recurring: ['Mudanças climáticas e eventos extremos', 'Geopolítica de energia e minérios', 'Leitura de mapa, gráfico e satélite', 'Território e povos tradicionais no Brasil', 'População e saneamento', 'Mitigação e políticas ambientais'],
        checklist: ['Usei o dado do material?', 'Expliquei o processo, não só o nome?', 'Os dois exemplos são diferentes?', 'A medida diz quem faz?'],
      },
    },
    {
      subject: 'História',
      howItCharges: [
        'Fonte primária em toda questão — excerto, canção, pintura, propaganda, fotografia —, e o item (a) pede para identificar o que a fonte mostra: a tela de Blanes sobre Brasil e Uruguai e o reino do Congo retratado à europeia (2023), as pinturas de Eckhout (2025), a crônica de Machado sobre o censo (2026).',
        'Brasil em todo ano: Tropicália (2023), proclamação da República e os "bestializados" (2024), Eckhout no Brasil holandês (2025), analfabetismo e voto no Império (2026).',
        'Mundo contemporâneo e África: Hiroshima e o pan-africanismo (2024), propaganda racial na África do Sul (2025), Tiananmen (2026). África aparece em três dos quatro anos.',
        'Medieval e moderna quase todo ano: operários e a Revolução Francesa (2023), as funções de um palácio (2024), mulheres perseguidas como hereges (2025), expansão marítima e universidades medievais (2026).',
      ],
      method: [
        { title: 'Situe a fonte', text: 'Comece por quem produziu, quando e para quem. A data do documento é metade da interpretação.' },
        { title: 'Conceito com nome próprio', text: 'Ao explicar, use o nome do processo e um exemplo datado: "voto censitário", "Lei Saraiva (1881)", "Longa Marcha".' },
        { title: '"Relacione" pede ponte explícita', text: 'Diga como A leva a B ou como A expressa B. Pôr os dois na mesma frase não relaciona.' },
        { title: 'Questione a afirmação do texto', text: 'Itens como "analise a afirmação" esperam relativização: o que ela mostra e o que ela esconde, com base no próprio excerto.' },
      ],
      traps: [
        { trap: 'Anacronismo: julgar a fonte com conceitos de hoje.', fix: 'Explique a fonte no seu tempo e só então, se o item pedir, compare com o presente.' },
        { trap: 'Resposta de manual que ignora a fonte.', fix: 'A banca quer o diálogo com o documento: cite o termo ou o detalhe da imagem que sustenta o que você diz.' },
        { trap: 'Confundir voto censitário com exigência de alfabetização.', fix: 'O censo (renda) vem da Constituição de 1824; a alfabetização entra com a Lei Saraiva, em 1881, e fica na República até 1988.' },
      ],
      discursive: {
        recurring: ['Fonte primária e iconografia', 'Brasil Colônia, Império e Primeira República', 'África e descolonização', 'Mundo contemporâneo', 'Cultura e música brasileira', 'Idade Média e Moderna pela mentalidade e pelo saber'],
        checklist: ['Situei a fonte no tempo?', 'Usei conceito com nome e data?', 'Citei o detalhe do documento?', 'Fiz a ponte quando o item pede relacionar?'],
      },
    },
    {
      subject: 'Matemática',
      howItCharges: [
        'Probabilidade nos quatro anos, muitas vezes condicional: funções com ponto fixo (2023), preferência atendida por kit (2024), risco relativo de doença (2025), letras de ARARA (2026).',
        'Funções e geometria analítica: tarifa afim e parábola (2023), reta e parábola, altura mínima de uma corda (2024). Sistemas lineares em 2025 e 2026; matemática financeira em 2025 (financiamento com juros) e 2026 (reajuste e desconto).',
        'Geometria com trigonometria: circunferências encaixadas (2023), sonar de submarino (2026). Somas numa tabela (2025) e o móbile em equilíbrio (2024) pedem achar o padrão.',
        'Os três itens formam escada: (a) aplica a definição num caso numérico, (b) generaliza, (c) pede um passo de raciocínio (o menor valor, a condição de existência, o caso geral).',
        'A resolução é obrigatória: o Guia de Provas diz que, nas questões com cálculo, não basta a resposta final.',
      ],
      method: [
        { title: 'Nomeie as variáveis', text: 'Escreva "seja x o número de frascos de 1 L" antes da primeira equação. O corretor precisa seguir o raciocínio.' },
        { title: 'Faça o caso pequeno primeiro', text: 'Quando o item (c) generaliza, teste valores pequenos e veja o padrão; depois prove ou justifique.' },
        { title: 'Probabilidade: casos e espaço', text: 'Diga o espaço amostral e os casos favoráveis, ou escreva o produto das probabilidades em ordem. Na condicional, divida pela probabilidade da condição.' },
        { title: 'Feche respondendo à pergunta', text: 'Termine com a frase da resposta ("foram 45 frascos de 1 L e 5 de 2 L") e confira o resultado no enunciado.' },
      ],
      traps: [
        { trap: 'Somar percentuais sucessivos.', fix: 'Aumento de 50% e desconto de 50% não se anulam: os fatores se multiplicam (1,5 × 0,5 = 0,75).' },
        { trap: 'Probabilidade condicional calculada sobre o total.', fix: 'Dado que algo ocorreu, o espaço encolhe para os casos em que ocorreu.' },
        { trap: '"Sistema impossível" respondido como "não sei".', fix: 'Mostrar que as equações se contradizem é a resposta; escreva a contradição.' },
      ],
      discursive: {
        recurring: ['Probabilidade e contagem', 'Porcentagem e matemática financeira', 'Funções e geometria analítica', 'Trigonometria e geometria espacial', 'Sequências', 'Sistemas lineares'],
        checklist: ['Defini as variáveis?', 'A conta está inteira na folha?', 'Respondi com frase e unidade?', 'Conferi o resultado no enunciado?'],
      },
    },
  ],
  discursive: {
    scoring: 'Cada questão vale de 0 a 5, corrigida por dois avaliadores independentes a partir de uma grade de respostas esperadas, que a banca amplia na uniformização para aceitar toda resposta válida. Resposta parcial pontua; a Fuvest não divulga a nota por questão, só a da redação.',
    protocol: [
      { title: 'Grife o verbo de comando', text: 'Cite pede o nome; explique pede o processo; justifique pede o porquê; relacione pede a ponte entre duas coisas; compare pede semelhança e diferença.' },
      { title: 'Use o material da questão', text: 'Toda questão traz texto, imagem, mapa ou gráfico. A resposta completa mostra que o material foi lido, com o trecho ou o dado.' },
      { title: 'Item por item, com a letra', text: 'Escreva "a)", "b)" e "c)" separados. Quando o item pede dois elementos, numere os dois.' },
      { title: 'Curta e técnica', text: 'Três a seis linhas por item, com o termo técnico e o exemplo. Texto longo e genérico não soma ponto.' },
      { title: 'Nunca se identifique', text: 'As folhas vão para a correção sem nome, e o Guia de Provas pede que você nunca se identifique nas respostas.' },
    ],
    lostPoints: [
      'Escrever sobre o tema em vez de responder ao comando.',
      'Entregar um exemplo quando o item pede dois.',
      'Resposta só com o resultado, sem a resolução, em questão com cálculo.',
      'Ignorar o texto ou a imagem da questão e responder de memória.',
      'Item em branco.',
    ],
  },
  essay: [
    'Duas propostas de gêneros diferentes (em 2026, dissertação sobre o perdão ou carta a uma personagem): escolha uma e marque na folha. Sem a marcação, a nota é zero, e zero na redação elimina.',
    'Quatro critérios de 1 a 4 (Guia de Provas 2027): tema, coletânea e autoria, peso 3; tipo e gênero, peso 2; coesão, coerência e progressão, peso 3; norma padrão e vocabulário, peso 2.',
    'Zera: não abordar o tema, não atender o tipo e gênero escolhidos, copiar a coletânea. Paráfrase superficial da coletânea fica no nível 2 do primeiro critério; o nível 4 pede apropriação dela com conhecimento próprio.',
    'O gênero conta: a carta precisa de local e data, vocativo, despedida e assinatura no formato pedido ("Nome"). Dissertação em forma de carta perde o critério de peso 2.',
    'Uma redação por semana com correção no ateliê, alternando dissertação e o gênero da segunda proposta, com 1h30 cronometrada.',
  ],
};

// Unifesp: escrita a partir das objetivas do 1º dia no banco (2022–2026, 125
// questões de Português e Inglês) e das 120 discursivas do 2º dia lidas nas
// provas de 2021 a 2026 (ver src/data/examTheory/unifesp/provas.ts).
const unifesp: ExamPlaybook = {
  board: 'Unifesp',
  thesis: 'Na Unifesp a prova de Medicina é decidida no 2º dia: 20 discursivas de Biologia, Química, Física e Matemática, cinco de cada, em ordem fixa. O 1º dia (Português, Inglês e redação) é de leitura fina: quem lê com método não perde ponto ali.',
  structure: [
    '1º dia: 25 objetivas (15 de Português, com Literatura, e 10 de Inglês) e a redação dissertativo-argumentativa.',
    '2º dia: 20 discursivas em ordem fixa — 1 a 5 Biologia, 6 a 10 Química, 11 a 15 Física, 16 a 20 Matemática —, em 4 horas.',
    'Nas discursivas, a resolução precisa estar no espaço de resposta: resultado sem conta não recebe nota cheia.',
    'Português vem em blocos: um poema, crônica ou ensaio sustenta 4 a 6 questões de leitura, figura de linguagem, pronome e formação de palavras.',
  ],
  examDays: [
    {
      label: '1º dia — Português, Inglês e redação',
      plan: [
        { title: 'Perguntas antes do texto', text: 'Cada texto vale várias questões. Leia as perguntas, marque o trecho citado e só então leia o texto: a Unifesp sempre indica a linha ou o verso.' },
        { title: 'Use a definição do enunciado', text: 'Expletiva, derivação imprópria, paradoxo: a banca costuma definir o termo no próprio enunciado. Aplique a definição alternativa por alternativa.' },
        { title: 'Inglês em ordem de parágrafo', text: 'As 10 questões seguem a ordem do texto. Para vocabulário e conectivo, substitua no trecho; para propósito, escolha o que cobre o texto inteiro.' },
        { title: 'Redação com tempo reservado', text: 'Com só 25 objetivas, sobra tempo: reserve pelo menos 1h30 para rascunho e passar a limpo.' },
      ],
    },
    {
      label: '2º dia — 20 discursivas',
      plan: [
        { title: '12 minutos por questão', text: 'Quatro horas para vinte questões dá 12 minutos cada. Comece pela matéria em que você é mais rápida, mas responda na folha certa: a ordem é fixa.' },
        { title: 'Conta completa no espaço', text: 'Fórmula, substituição com unidades e resultado com unidade. O espaço é limitado: rascunhe antes, passe só o essencial.' },
        { title: 'Termo técnico e porquê', text: 'Em Biologia e Química, nomeie o processo e diga o mecanismo em uma frase. Nomear sem explicar vale metade.' },
        { title: 'Nenhum item em branco', text: 'A nota é por item. O item (a) costuma ser conceitual e rápido: garanta-o antes de travar no (b).' },
      ],
    },
  ],
  subjects: [
    {
      subject: 'Português',
      howItCharges: [
        'Figuras de linguagem é o capítulo campeão: paradoxo, hipérbole, personificação e expressão expletiva em sonetos de Camões, Bocage e Machado.',
        'Formação de palavras cai todo ano: sentido de prefixo, sufixo afetivo e derivação imprópria.',
        'Pronomes (referência de lhe, se, que), orações adverbiais (concessão, causa, condição) e tipos de discurso completam a gramática.',
        'Literatura vem pelo texto: Machado de Assis (crônica e poema), Camões, poesia árcade.',
      ],
      method: [
        { title: 'Teste de substituição', text: 'Pronome: troque pelo referente. Conjunção: troque por "embora", "porque", "se". Expletiva: retire e veja se a frase continua.' },
        { title: 'Separe autor e personagem', text: 'Na crônica e no poema, pergunte quem fala e com que ironia.' },
      ],
      traps: [
        { trap: 'Marcar antítese quando se pede paradoxo.', fix: 'Paradoxo é contradição no mesmo referente.' },
        { trap: '"Posto que" sempre concessivo.', fix: 'A Unifesp já cobrou com sentido de causa: decida pelo contexto.' },
      ],
    },
    {
      subject: 'Inglês',
      howItCharges: [
        'Dois textos de imprensa (BBC, The Economist, The Conversation) com 10 questões: propósito, informação, vocabulário em contexto, conectivo e referência.',
        'Cartuns em inglês aparecem também nas questões de Português.',
      ],
      method: [
        { title: 'Conectivos de cor', text: 'yet = no entanto; though = embora; despite = apesar de; as = porque (às vezes); unless = a menos que.' },
        { title: 'Gráfico com o dedo no eixo', text: 'Leia os dois pontos que a alternativa compara antes de decidir.' },
      ],
      traps: [
        { trap: 'Propósito que descreve só um parágrafo.', fix: 'O propósito cobre o texto todo.' },
        { trap: 'Falsos cognatos (actually, eventually).', fix: 'Na verdade; por fim.' },
      ],
    },
    {
      subject: 'Biologia',
      howItCharges: [
        'Cinco discursivas abrindo o 2º dia, sempre a partir de caso real: vírus oncolítico, javaporco, splicing na AME, vitamina D.',
        'Genética e biologia molecular, ecologia, fisiologia humana e saúde se revezam; plantas e evolução aparecem quase todo ano.',
      ],
      method: [
        { title: 'Processo, estrutura, consequência', text: 'Diga qual processo explica o caso, onde ocorre e o que muda no organismo.' },
        { title: 'Genética com letras', text: 'Monte genótipos e cruzamento antes de qualquer probabilidade.' },
      ],
      traps: [
        { trap: 'Resposta lamarckista em evolução.', fix: 'A variação existia antes e foi selecionada.' },
        { trap: 'Soro estimula anticorpos.', fix: 'Soro é anticorpo pronto; vacina estimula memória.' },
      ],
      discursive: {
        recurring: ['Genética e biologia molecular', 'Ecologia', 'Citologia', 'Fisiologia humana', 'Saúde e parasitoses', 'Plantas e evolução'],
        checklist: ['Nomeou o processo?', 'Explicou o mecanismo em uma frase?', 'Fechou com a consequência?'],
      },
    },
    {
      subject: 'Química',
      howItCharges: [
        'Equilíbrio e termoquímica, equilíbrio iônico (pH, Kps), estequiometria e orgânica (funções, isomeria, reações) caem todo ano.',
        'Soluções, eletroquímica e radioatividade se revezam; estrutura e ligações aparecem como item (a).',
      ],
      method: [
        { title: 'Equação balanceada primeiro', text: 'Toda conta parte dela.' },
        { title: 'Le Chatelier com o porquê', text: 'Diga para onde desloca e qual perturbação o equilíbrio compensa.' },
      ],
      traps: [
        { trap: 'Esquecer o expoente do coeficiente no Kps e no Kc.', fix: 'Cada concentração é elevada ao seu coeficiente.' },
        { trap: 'Isomeria sem justificar.', fix: 'Aponte o carbono quiral ou a dupla com ligantes diferentes.' },
      ],
      discursive: {
        recurring: ['Equilíbrio e termoquímica', 'Equilíbrio iônico', 'Estequiometria', 'Orgânica', 'Soluções', 'Eletroquímica e radioatividade'],
        checklist: ['Equação balanceada?', 'Unidades em cada passo?', 'Justificou deslocamento ou isomeria?'],
      },
    },
    {
      subject: 'Física',
      howItCharges: [
        'Mecânica (cinemática, dinâmica, energia) cai todo ano; estática, hidrostática, gases, calor, ondas, óptica e eletricidade se revezam.',
        'Os itens são contas curtas com contexto do cotidiano ou médico.',
      ],
      method: [
        { title: 'Desenho e forças', text: 'Faça o diagrama de corpo livre antes de escrever a equação.' },
        { title: 'Fórmula antes do número', text: 'Escreva a lei, substitua com unidade, confira a ordem de grandeza.' },
      ],
      traps: [
        { trap: 'Temperatura em °C nas leis dos gases.', fix: 'Use kelvin.' },
        { trap: 'Resistores em paralelo somados direto.', fix: 'Some os inversos.' },
      ],
      discursive: {
        recurring: ['Mecânica', 'Estática e hidrostática', 'Gases', 'Calorimetria', 'Ondas', 'Óptica', 'Eletricidade'],
        checklist: ['Desenhou?', 'Unidade no SI?', 'Resultado com unidade?'],
      },
    },
    {
      subject: 'Matemática',
      howItCharges: [
        'Fecha o 2º dia com 5 discursivas: probabilidade e contagem, geometria plana e espacial, analítica, funções e aritmética (porcentagem, progressões).',
        'Cada questão tem dois itens; o (a) costuma ser direto.',
      ],
      method: [
        { title: 'Mostre o raciocínio', text: 'Em contagem, diga o que cada fator conta; em geometria, faça a figura com as medidas.' },
        { title: 'Confira com caso pequeno', text: 'Teste a fórmula com números simples antes de aplicar.' },
      ],
      traps: [
        { trap: 'Contar ordem quando ela não importa.', fix: 'Pergunte se trocar dois elementos gera outro caso.' },
        { trap: 'Porcentagens sucessivas somadas.', fix: 'Multiplique os fatores.' },
      ],
      discursive: {
        recurring: ['Probabilidade e contagem', 'Geometria plana', 'Geometria espacial', 'Geometria analítica', 'Funções', 'Aritmética'],
        checklist: ['Resolução no espaço?', 'Cada fator explicado?', 'Resposta final destacada?'],
      },
    },
  ],
  discursive: {
    scoring: 'Cada discursiva é corrigida por item. Resultado sem resolução não recebe nota cheia, e a resolução precisa estar no espaço de resposta.',
    protocol: [
      { title: 'Sublinhe o verbo de comando', text: 'Cite, explique, justifique, calcule: cada um pede uma coisa diferente.' },
      { title: 'Item por item', text: 'Escreva "a)" e "b)" separados e responda tudo o que cada item pede.' },
      { title: 'Conta completa', text: 'Fórmula, substituição com unidade, resultado com unidade.' },
      { title: 'Termo técnico e porquê', text: 'Nomear sem justificar vale metade.' },
    ],
    lostPoints: [
      'Resposta só com o número final.',
      'Item em branco.',
      'Resolução fora do espaço.',
      'Equação sem balancear e resultado sem unidade.',
    ],
  },
  essay: [
    'Temas em forma de pergunta ou dilema ("Derrubar monumentos?", "É possível conciliar mérito e bem comum?"): a tese responde.',
    'Quatro parágrafos: introdução com tese, dois desenvolvimentos com razões diferentes, conclusão.',
    'Coletânea como apoio, sem cópia; proposta de intervenção não é exigida.',
    'Repertório explicado, não só citado.',
  ],
};

export const examPlaybooks: ExamPlaybook[] = [famerp, unifesp, ufms, fuvest];

export function playbookFor(board: string): ExamPlaybook | undefined {
  return examPlaybooks.find((p) => p.board.toLowerCase() === board.toLowerCase());
}

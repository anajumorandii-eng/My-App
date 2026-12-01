import type { ChapterTheory } from '../types';

export const ufmsAdditionalTheory: Record<string, ChapterTheory> = {
  'bio_ecologia::Introdução à Ecologia': {
    howItFalls: 'A UFMS combina identificação de relações ecológicas com níveis tróficos e efeitos indiretos numa teia. A prova pode pedir a classificação da interação ou o que acontece com uma população que nem aparece na relação inicial.',
    explanation: [
      'Uma população reúne indivíduos da mesma espécie em certa área. O conjunto de populações forma uma comunidade. Quando se considera também o ambiente físico e suas interações com os seres vivos, fala-se em ecossistema. Para classificar uma relação, identifique se os participantes são da mesma espécie e se cada um se beneficia, é prejudicado ou permanece sem efeito detectável.',
      'Na cadeia alimentar, a seta indica o caminho da matéria e da energia do recurso para quem o consome. Produtores formam matéria orgânica a partir de fontes inorgânicas de carbono; consumidores obtêm alimento de outros seres vivos. Uma teia representa várias cadeias ligadas. Por isso, a redução de uma população pode afetar remotamente outra. A intensidade e até o sentido do efeito dependem de quais relações mudam e de quais alternativas existem.',
    ].join('\n\n'),
    applications: ['Interpretar efeitos da perda de polinizadores.', 'Ler teias alimentares de ambientes como o Pantanal.', 'Prever efeitos indiretos de mudanças no controle de uma população.'],
    strategy: ['Identifique quem consome quem e anote a direção da seta.', 'Para cada efeito indireto, escreva uma etapa causal e explicite o que ficou constante.'],
    examples: [{
      title: 'Um efeito indireto no pomar',
      prompt: 'Em um pomar hipotético, besouros visitam as flores e as polinizam. Se aranhas passarem a capturar mais besouros e não houver outros polinizadores, o que pode acontecer com a produção de frutos?',
      steps: ['A captura aumenta a mortalidade dos besouros.', 'Se diminuírem as visitas às flores, a polinização pode cair.', 'Para plantas que dependem dessa polinização, isso pode reduzir a formação de frutos.'],
    }],
    traps: [
      { trap: 'Contar o produtor como consumidor primário.', fix: 'O produtor ocupa o primeiro nível trófico. O consumidor primário se alimenta dele.' },
      { trap: 'Concluir que houve competição só porque duas espécies aparecem no mesmo lugar.', fix: 'Procure evidência de disputa por um recurso limitado.' },
    ],
    patterns: [
      { title: 'Relações ecológicas', questions: ['2019 q31', '2024 q34'], asks: 'Identificar os participantes e classificar o efeito da interação sobre cada um.', solve: ['Decida se são da mesma espécie.', 'Classifique benefício, prejuízo ou neutralidade antes de nomear a interação.'], distractors: 'Trocam interação entre espécies por relação na mesma espécie ou confundem benefício mútuo com benefício unilateral.' },
      { title: 'Níveis tróficos e efeitos indiretos', questions: ['2020 q34', '2023 q32'], asks: 'Identificar o nível trófico ou explicar o efeito de uma alteração nas interações.', solve: ['Ache o produtor ou o serviço ecológico envolvido.', 'Siga uma ligação de cada vez para justificar a consequência.'], distractors: 'Invertem a ordem dos níveis tróficos ou ignoram o efeito de uma população intermediária.' },
    ],
  },
  'fis_estatica::Hidrostática: Densidade e Pressão': {
    howItFalls: 'A UFMS alterna densidade de misturas, pressão a uma profundidade, transmissão de pressão e equilíbrio de flutuação. Em situações que combinam dois fenômenos, identifique primeiro de que corpo o problema pede o equilíbrio.',
    explanation: [
      'Densidade mede a massa por unidade de volume. Em fluido em repouso de densidade uniforme, a pressão cresce com a profundidade, pois os pontos inferiores sustentam o peso da coluna de fluido. No mesmo fluido conectado e em repouso, pontos na mesma altura e sob as mesmas condições de contorno têm a mesma pressão, independentemente do formato do recipiente.',
      'Pelo princípio de Pascal, uma variação de pressão aplicada a um fluido confinado em equilíbrio é transmitida ao fluido. Se a altura dos êmbolos puder ser desprezada, a mesma variação de pressão produz forças proporcionais às áreas. O empuxo resulta da diferença de pressão entre pontos do corpo a diferentes alturas e vale o peso do volume de fluido deslocado. Na flutuação sem outras forças verticais, o empuxo equilibra o peso.',
    ].join('\n\n'),
    formulas: [
      { tex: String.raw`\rho=\frac{m}{V},\qquad p=p_0+\rho gh,\qquad E=\rho_{\text{fluido}}gV_{\text{submerso}}`, meaning: 'Use h como profundidade abaixo da superfície de pressão p₀ e o volume realmente submerso para calcular o empuxo.' },
      { tex: String.raw`\frac{F_1}{A_1}=\frac{F_2}{A_2}`, meaning: 'Relação entre as forças associadas à mesma pressão em êmbolos de áreas A₁ e A₂.' },
    ],
    applications: ['Calcular a carga que uma boia consegue sustentar.', 'Analisar diferença de pressão na água.', 'Entender a multiplicação de força numa prensa hidráulica.'],
    strategy: ['Converta as unidades e separe a densidade do fluido da densidade do objeto.', 'Desenhe as forças ou marque os pontos de pressão e a profundidade antes de montar a igualdade.'],
    examples: [{
      title: 'Carga em uma plataforma flutuante',
      prompt: 'Uma plataforma de 4 kg suporta uma caixa de 9 kg. Qual é o volume de água deslocado no equilíbrio, se a densidade da água é 1 kg/L?',
      steps: ['A massa total que deve ser sustentada é 13 kg.', 'Empuxo e peso têm mesmo módulo. Como g aparece nos dois lados da igualdade, a massa de água deslocada é 13 kg.', 'Com densidade de 1 kg/L, isso corresponde a 13 L.'],
    }],
    traps: [
      { trap: 'Calcular o empuxo sempre com o volume total do objeto.', fix: 'Use o volume submerso. Eles só são iguais se o objeto estiver totalmente imerso.' },
      { trap: 'Confundir pressão absoluta com o acréscimo hidrostático.', fix: 'Some a pressão da superfície quando a questão pedir pressão absoluta.' },
    ],
    patterns: [
      { title: 'Pressão e transmissão de força', questions: ['2022 q39', '2026 q37'], asks: 'Comparar profundidades ou combinar pressão com as áreas dos êmbolos.', solve: ['Identifique se há uma coluna de fluido ou um acréscimo de pressão transmitido.', 'Relacione pressão e força pela área quando o problema envolver êmbolos.'], distractors: 'Trocam a área pelo raio ou atribuem à forma do recipiente uma pressão que depende da profundidade.' },
      { title: 'Densidade e equilíbrio de flutuação', questions: ['2022 q38', '2023 q36', '2025 q37', '2026 q38'], asks: 'Comparar densidades ou determinar a condição de flutuação em um fluido.', solve: ['Calcule a densidade como massa total dividida por volume total quando houver mistura.', 'No equilíbrio, compare peso e empuxo. Se ar preso variar de volume, compare as pressões antes de recalcular o deslocamento.'], distractors: 'Fazem média simples de densidades sem conferir volumes ou calculam o empuxo com o volume errado.' },
    ],
  },
  'his_moderna_iluminismo::Vida Urbana e Renascimento Cultural': {
    howItFalls: 'A UFMS relaciona comércio e vida urbana às condições do Renascimento, reconhece traços do humanismo e usa Maquiavel para cobrar autonomia da análise política e a relação entre virtù e fortuna.',
    explanation: [
      'Nas cidades da Península Itálica, comércio, crédito e circulação de textos favoreceram a formação de públicos letrados e de redes de patrocínio. O mecenato ajudava artistas e estudiosos a manter o trabalho e dava prestígio aos patronos. O florescimento do Renascimento foi desigual entre regiões e conviveu com instituições religiosas. A circulação de obras clássicas ofereceu modelos e problemas que foram retrabalhados em novos contextos.',
      'O humanismo valorizou o estudo de línguas, retórica, história e textos antigos, com atenção à ação humana. Na política, Maquiavel procurou investigar como o poder de fato se conquista e se sustenta. Virtù é a capacidade de agir e adaptar os meios; fortuna abrange circunstâncias que escapam ao controle. A análise distingue a eficácia de uma ação política de sua conformidade com uma regra moral.',
    ].join('\n\n'),
    applications: ['Interpretar a relação entre patrocínio, arte e prestígio urbano.', 'Distinguir práticas humanistas de uma rejeição generalizada da religião.', 'Ler trechos de O Príncipe no contexto das disputas italianas.'],
    strategy: ['Situe a fonte na cidade, no período e no tipo de produção.', 'Separe a condição material, como patrocínio, da inovação cultural ou política em discussão.'],
    examples: [{
      title: 'A encomenda de um painel',
      prompt: 'Mercadores de uma cidade financiam um painel para uma igreja. A obra representa uma cena religiosa com atenção à proporção e a modelos clássicos. Que aspectos do Renascimento aparecem juntos?',
      steps: ['O financiamento é um exemplo de mecenato ligado à riqueza urbana.', 'As proporções e os modelos clássicos indicam escolhas formais associadas ao Renascimento.', 'O tema religioso evidencia a convivência entre as novas práticas e a cultura cristã.'],
    }],
    traps: [
      { trap: 'Concluir que o humanismo eliminou a religião da produção artística.', fix: 'Considere a presença de patronos religiosos e a permanência dos temas cristãos.' },
      { trap: 'Ler virtù como bondade moral.', fix: 'Em Maquiavel, procure habilidades políticas e capacidade de agir diante das circunstâncias.' },
    ],
    patterns: [
      { title: 'Vida urbana e repertório clássico', questions: ['2020 q53', '2020 q58', '2024 q56'], asks: 'Explicar condições urbanas e reconhecer práticas do humanismo.', solve: ['Relacione as redes de comércio, educação e patrocínio.', 'Procure referências a retórica, línguas antigas e reflexão sobre a ação humana.'], distractors: 'Tratam o Renascimento como fenômeno isolado da circulação econômica ou atribuem a ele uma ruptura religiosa total.' },
      { title: 'Maquiavel e ação política', questions: ['2022 q60', '2026 q54'], asks: 'Identificar O Príncipe ou distinguir capacidade política e circunstâncias na análise da manutenção do poder.', solve: ['Identifique o que depende do governante e o que vem das circunstâncias.', 'Interprete a decisão pela realidade política descrita no texto.'], distractors: 'Confundem virtù com virtude cristã ou fazem a ação depender apenas da sorte.' },
    ],
  },
  'ing_01::Text Comprehension: Digital Technology': {
    howItFalls: 'Textos sobre tecnologia digital e seus efeitos servem de base a questões de compreensão, tradução e gramática. No mesmo bloco, o comando pode passar de um dado literal para a função de um pronome ou de um conector.',
    explanation: [
      'Comece pelo comando e marque o tipo de evidência pedido. Para uma informação literal, procure no texto os participantes, o verbo e as condições da afirmação. Para uma inferência, junte pistas e mantenha o grau de certeza: may expressa possibilidade, enquanto will geralmente aponta para previsão ou decisão. Quando o enunciado pedir o propósito do texto, observe se ele explica, relata, argumenta ou produz humor.',
      'Sentido e estrutura andam juntos. Em “A few students use it, but most prefer paper”, “a few” limita a quantidade, “it” precisa de um referente singular e “but” sinaliza contraste. Uma tradução pode soar natural e ainda estar errada se trocar “alguns” por “a maioria” ou eliminar o contraste. Na gramática, identifique a função da palavra dentro da oração; a mesma forma pode ocupar papéis diferentes.',
    ].join('\n\n'),
    applications: ['Ler notícias sobre tecnologia sem ampliar as conclusões da fonte.', 'Traduzir alternativas mantendo comparação, intensidade e negação.', 'Identificar referência pronominal e contraste em tirinhas e reportagens.'],
    strategy: ['Antes de traduzir a frase inteira, localize o verbo principal e quem pratica a ação.', 'Compare a alternativa com o trecho decisivo, conferindo modais, quantificadores e conectores.'],
    examples: [{
      title: 'Do trecho à inferência',
      prompt: '“Students may join the workshop online, but only those present can borrow a laptop.” É correto dizer que todos os participantes podem pedir um notebook emprestado?',
      steps: ['“May join” indica que é possível participar pela internet.', '“But” introduz uma restrição. “Only those present” limita o empréstimo a quem está presente.', 'Logo, participar remotamente e poder retirar um notebook são condições diferentes.'],
    }],
    traps: [
      { trap: 'Transformar “may” em certeza.', fix: 'Mantenha a possibilidade, ou a permissão quando o contexto indicar essa leitura.' },
      { trap: 'Escolher o substantivo mais próximo como referente do pronome.', fix: 'Verifique número, posição e sentido ao substituir o pronome pelo candidato.' },
    ],
    patterns: [
      { title: 'Informação, propósito e inferência', questions: ['2019 q4', '2019 q5', '2025 q1', '2026 q1', '2026 q2'], asks: 'Localizar informação, reconhecer o tipo predominante de texto ou explicar o efeito de uma situação.', solve: ['Leia título, subtítulo ou sequência da tirinha.', 'Para inferir, indique quais pistas sustentam a resposta.'], distractors: 'Tomam o tema pelo propósito do texto ou ignoram a diferença entre a situação esperada e a que acontece.' },
      { title: 'Tradução e vocabulário em contexto', questions: ['2024 q1', '2025 q2', '2025 q3', '2025 q5'], asks: 'Preservar o sentido de um termo ou trecho ao traduzi-lo ou parafraseá-lo.', solve: ['Compare a função sintática e a relação entre os termos.', 'Confira se a alternativa preserva grau, direção e avaliação.'], distractors: 'Mudam a intensidade de um adjetivo, invertem participantes ou introduzem informação nova.' },
      { title: 'Gramática a serviço da leitura', questions: ['2024 q2', '2024 q3', '2025 q4', '2026 q3', '2026 q4', '2026 q5'], asks: 'Explicar o tempo verbal, o referente ou a função de uma palavra na frase.', solve: ['Separe sujeito, verbo e termos acessórios.', 'Teste o referente e leia o que o conector une.'], distractors: 'Tomam um adjunto deslocado por sujeito ou confundem uma palavra com outra que tem tradução parecida.' },
    ],
  },
  'soc_movimentos_sociais::Movimentos Sociais Clássicos e Contemporâneos': {
    howItFalls: 'O banco da UFMS reúne questões sobre o que caracteriza um movimento social, o operariado das primeiras décadas do século XX e a contestação expressa na cultura juvenil.',
    explanation: [
      'Um movimento social articula atores em torno de uma reivindicação ou de um conflito coletivo. Redes de identificação e meios de mobilização dão continuidade à ação. O alvo pode ser o Estado, empresas, instituições ou normas culturais. Organizações formais podem participar, mas movimentos também se apoiam em associações informais, encontros e meios de comunicação.',
      'No movimento operário, greves e associações articulam demandas sobre salários, jornada e condições de trabalho. Na Greve Geral de 1917, em São Paulo, a mobilização extrapolou uma fábrica e reuniu diferentes categorias e apoios. A música também pode dar forma pública à contestação, difundindo críticas e identidades. Para analisar uma expressão cultural, pergunte que conflito ela torna visível e se a questão trata de mobilização organizada ou de crítica social mais ampla.',
    ].join('\n\n'),
    applications: ['Interpretar uma greve como forma de pressão coletiva.', 'Analisar cultura juvenil e crítica social.', 'Comparar reivindicações ligadas a trabalho, direitos e identidade.'],
    strategy: ['Localize atores, reivindicação e destinatário da ação.', 'Relacione o repertório usado, como greve ou produção cultural, ao conflito do período.'],
    examples: [{
      title: 'Da queixa individual à ação coletiva',
      prompt: 'Trabalhadores de três lojas criam uma comissão, reúnem relatos de jornadas excessivas e negociam uma regra comum. O que dá caráter coletivo à ação?',
      steps: ['As pessoas coordenam ações em mais de um local de trabalho.', 'A comissão converte queixas parecidas em uma reivindicação pública compartilhada.', 'A negociação identifica destinatários capazes de alterar a regra contestada.'],
    }],
    traps: [
      { trap: 'Tratar qualquer reunião pública como movimento social.', fix: 'Procure continuidade ou articulação em torno de um conflito ou uma reivindicação.' },
      { trap: 'Reduzir todo movimento à ação partidária.', fix: 'Considere sindicatos, associações, redes informais e outros atores.' },
    ],
    patterns: [
      { title: 'Atores, reivindicação e formas de contestação', questions: ['2020 q52', '2023 q50', '2026 q56'], asks: 'Reconhecer ação coletiva, situar uma greve historicamente ou interpretar uma expressão cultural de protesto.', solve: ['Identifique os atores, a demanda ou a crítica e a forma usada para expressá-la.', 'Confira o contexto histórico antes de associar uma ação a uma organização.'], distractors: 'Confundem contestação política e cultural com lazer ou atribuem uma mobilização a outro período.' },
    ],
  },
  'fil_moderna_racionalismo_empirismo::Descartes e o Método: a Dúvida Hiperbólica': {
    howItFalls: 'A questão disponível no banco pede identificar Descartes pelas pistas da dúvida metódica e da primeira certeza do sujeito pensante.',
    explanation: [
      'Descartes radicaliza provisoriamente a dúvida para encontrar uma afirmação que resista às hipóteses de erro. Os sentidos por vezes enganam. A hipótese do sonho permite duvidar da experiência presente. A hipótese do gênio maligno imagina um engano tão amplo que até operações aparentemente claras poderiam estar sob suspeita. Cada hipótese testa um apoio mais profundo do conhecimento.',
      'Mesmo sob a hipótese de engano, duvidar ou ser enganado supõe que ocorre pensamento. Enquanto penso, não posso negar minha existência sem exercitar precisamente o ato que a torna evidente. Nas Meditações, essa certeza aparece na afirmação “eu sou, eu existo” enquanto é pensada. Ela estabelece a existência do sujeito pensante naquele ato. O percurso cartesiano ainda precisa argumentar sobre o corpo, o mundo exterior e a confiança em outros juízos.',
    ].join('\n\n'),
    applications: ['Distinguir dúvida como método de dúvida como conclusão.', 'Reconhecer o que uma hipótese cética consegue colocar em dúvida.', 'Separar a certeza do próprio pensamento da existência das coisas percebidas.'],
    strategy: ['Organize as hipóteses de erro pelo que cada uma põe sob suspeita.', 'Ao chegar ao cogito, pergunte o que o ato de negar já exige reconhecer.'],
    examples: [{
      title: 'Uma sala que pode ser sonho',
      prompt: 'Uma pessoa duvida de estar de fato numa sala, porque talvez esteja sonhando. O que permanece certo nesse momento, de acordo com Descartes?',
      steps: ['A sala pode ser uma aparência do sonho.', 'A dúvida sobre a sala já é um ato de pensamento.', 'Enquanto pensa, a pessoa tem a certeza de que existe como sujeito desse ato.'],
    }],
    traps: [
      { trap: 'Tomar a dúvida hiperbólica como defesa de que nada pode ser conhecido.', fix: 'Ela testa crenças para encontrar uma certeza que resista ao engano.' },
      { trap: 'Achar que o cogito confirma imediatamente todas as percepções.', fix: 'A primeira certeza é a existência do sujeito enquanto pensa.' },
    ],
    patterns: [
      { title: 'Como reconhecer a dúvida cartesiana', questions: ['2019 q55'], asks: 'Identificar o filósofo associado à dúvida metódica e ao cogito.', solve: ['Localize a hipótese do engano radical e a certeza que resiste a ela.', 'Associe a sequência dúvida e certeza do sujeito pensante à filosofia de Descartes.'], distractors: 'Apresentam outros filósofos. Use o gênio maligno e o cogito para identificar quem formula o argumento.' },
    ],
  },
};

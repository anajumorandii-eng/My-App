export const unifesp2026Sources = {
  languages: 'https://documento.vunesp.com.br/documento/stream/NzUzOTExNQ%3d%3d',
  specifics: 'https://documento.vunesp.com.br/documento/stream/NzUzOTcyNg%3d%3d',
  answerKey: 'https://documento.vunesp.com.br/documento/stream/NzUzOTExMQ%3d%3d',
};

interface WorkedExample {
  subject: string;
  incidence: string;
  approach: string;
  paper: 'languages' | 'specifics';
  item: string;
  page: number;
  problem: string;
  steps: string[];
  answer: string;
}

export const unifespWorkedExamples: WorkedExample[] = [
  {
    subject: 'Português',
    incidence: 'Entendimento de texto foi o assunto principal em 37 de 63 itens. Análise sintática apareceu em 16 de 63. A gramática é cobrada dentro de crônicas, poemas e outros textos.',
    approach: 'Quando a banca pergunta pela mesma acepção, identifique a função da palavra no trecho e teste uma paráfrase em cada alternativa. A frase precisa preservar a relação de sentido e a estrutura.',
    paper: 'languages', item: 'Questão 10', page: 5,
    problem: 'A crônica diz que “Mesmo a Solange reconhece” o exagero do pai. Qual alternativa emprega “mesmo” com o mesmo sentido?',
    steps: [
      'A frase inclui uma pessoa da qual se poderia esperar uma opinião mais favorável ao pai. A troca por “Até a Solange reconhece” preserva esse efeito.',
      'Em “Mesmo os amigos deixaram de lhe emprestar dinheiro”, a troca por “Até os amigos” funciona pela mesma razão. O grupo incluído é justamente aquele de que se esperaria ajuda.',
      'Elimine A pela concessão (“embora ressentido”), B pela confirmação (“de fato”), D pela ênfase temporal e E pelo reforço de identidade (“ele próprio”).',
    ],
    answer: 'Alternativa C. “Mesmo” tem valor inclusivo nas duas frases.',
  },
  {
    subject: 'Literatura',
    incidence: 'Romantismo e Realismo reuniram 4 dos 10 itens classificados em Literatura. Simbolismo, Pré-Modernismo e Modernismo reuniram outros 4.',
    approach: 'Sublinhe os traços que o texto atribui ao movimento e identifique a tradição contra a qual ele reage. Uma escola citada pode ser apenas o termo de comparação.',
    paper: 'languages', item: 'Questão 06', page: 4,
    problem: 'Um excerto de Arnold Hauser descreve uma virada artística que valoriza os sentimentos individuais e enfraquece o racionalismo. A que movimento ele se refere?',
    steps: [
      'Identifique os dois indícios que precisam funcionar juntos: primazia da disposição individual e reação à autoridade da razão.',
      'A menção ao Iluminismo situa o racionalismo que perde força. Ela desfavorece o Arcadismo como resposta. O gótico também aparece como referência histórica.',
      'A liberdade do artista de seguir seus sentimentos e a reação ao racionalismo situam a descrição no Romantismo.',
    ],
    answer: 'Alternativa C. Romantismo.',
  },
  {
    subject: 'Inglês',
    incidence: 'Compreensão de texto foi o assunto principal dos 52 itens classificados. A prova explora tese, inferência, referência pronominal e conectivos em contexto.',
    approach: 'Em questões de substituição, nomeie primeiro a relação entre as ideias. Depois verifique se a alternativa aceita o mesmo complemento e mantém a lógica da frase.',
    paper: 'languages', item: 'Questão 20', page: 8,
    problem: 'No texto sobre a música brasileira, qual opção substitui “despite” em “But, despite this dominance”?',
    steps: [
      'O domínio local do gênero cria uma expectativa que a frase contraria ao discutir seu alcance fora do país. A relação é de concessão.',
      '“Notwithstanding this dominance” preserva a ideia de “apesar desse domínio” e aceita o mesmo grupo nominal.',
      '“Due to” introduziria causa. “As well as” acrescentaria informação. “Whereas” exigiria uma oração. “Instead of” indicaria substituição.',
    ],
    answer: 'Alternativa C. Notwithstanding.',
  },
  {
    subject: 'Redação',
    incidence: 'Introdução, argumentação e coerência foram classificadas como foco principal de 4 das 5 propostas.',
    approach: 'Identifique o gênero no comando, transforme a tensão do tema em uma tese e dê uma função própria a cada parágrafo. Use a coletânea para sustentar o raciocínio.',
    paper: 'languages', item: 'Proposta de redação', page: 10,
    problem: 'O tema de 2026 pede um texto dissertativo-argumentativo sobre o luto contemporâneo entre a espetacularização da morte e a manutenção da lembrança coletiva.',
    steps: [
      'Introdução. As redes sociais ampliam o alcance das homenagens e fazem do luto uma experiência compartilhada. A mesma visibilidade favorece a exploração da intimidade. A tese é que a exposição preserva a memória quando mantém o vínculo com a trajetória do falecido e respeita quem está de luto.',
      'Desenvolvimento 1. Um arquivo de relatos e homenagens reúne pessoas que conheceram o falecido em épocas diferentes. Ao preservar contribuições que cada grupo conheceu, esse registro mobiliza a visibilidade para construir memória coletiva.',
      'Desenvolvimento 2. A disputa por atenção estimula a circulação de detalhes íntimos sem relação com a trajetória da pessoa. Quando o choque vira o motivo da publicação, o sofrimento dos familiares funciona como conteúdo para manter a audiência.',
      'Conclusão. O valor da exposição depende de sua finalidade e de seus limites. O registro público pode sustentar a lembrança coletiva quando preserva o legado e considera a privacidade dos envolvidos.',
    ],
    answer: 'Modelo de desenvolvimento autoral. A tese responde aos dois polos do tema e os argumentos explicam em que condições a visibilidade produz efeitos diferentes.',
  },
  {
    subject: 'Biologia',
    incidence: 'Fisiologia animal e humana apareceu em 5 de 25 discursivas e genética em 4 de 25. Um mesmo item pode conectar níveis de organização diferentes.',
    approach: 'Divida o comando em tarefas. Em questões de mecanismo, escreva uma sequência causal que ligue a condição inicial ao efeito pedido, nomeando as estruturas que fazem a ligação.',
    paper: 'specifics', item: 'Questão 04', page: 6,
    problem: 'A questão liga a síntese de vitamina D à absorção intestinal de cálcio e à contração muscular.',
    steps: [
      'Item a. A radiação UVB permite a síntese cutânea. A vitamina D é lipossolúvel e pode se acumular no tecido conjuntivo adiposo.',
      'Item b, primeira parte. A vitamina D ativa aumenta a absorção intestinal de Ca²⁺. Isso contribui para a disponibilidade do íon que a fibra muscular armazena no retículo sarcoplasmático.',
      'Item b, segunda parte. Quando a fibra é estimulada, o retículo libera Ca²⁺. O íon se liga à troponina, desloca a tropomiosina e permite a interação entre actina e miosina, encurtando o sarcômero. A recaptação de Ca²⁺ permite o relaxamento.',
    ],
    answer: 'Radiação UVB e tecido adiposo no item a. No item b, a ligação entre intestino e músculo é a disponibilidade de Ca²⁺, cujo fluxo o retículo controla.',
  },
  {
    subject: 'Química',
    incidence: 'Estequiometria foi assunto principal em 6 de 25 questões. Equilíbrio químico e soluções apareceram em 4 de 25 cada.',
    approach: 'Antes de calcular, identifique o estado físico das espécies, escreva a equação e marque os coeficientes. Ao prever um deslocamento térmico, use o sinal do ΔH no sentido que o comando especifica.',
    paper: 'specifics', item: 'Questão 06', page: 8,
    problem: 'Para 3 Fe(s) + 4 H₂O(g) ⇌ Fe₃O₄(s) + 4 H₂(g), determine Kp, a variação de NOX do hidrogênio, ΔH e o efeito do aquecimento.',
    steps: [
      'Item a. As atividades dos sólidos puros são unitárias. Escreva Kp = (pH₂)⁴/(pH₂O)⁴. O hidrogênio passa de +1 na água para 0 no H₂, sofrendo redução.',
      'Item b. Aplique produtos menos reagentes com seus coeficientes. Fe(s) e H₂(g) têm entalpias de formação nulas. Com os dados do enunciado, ΔH = −1.117 − 4(−242) = −149 kJ para a reação como escrita.',
      'Como o sentido direto libera calor, o aumento da temperatura favorece o sentido inverso, endotérmico. No novo equilíbrio, o rendimento de H₂ diminui.',
    ],
    answer: 'Kp = (pH₂)⁴/(pH₂O)⁴, NOX de +1 para 0 e ΔH = −149 kJ. O aquecimento diminui a produção de H₂ no equilíbrio.',
  },
  {
    subject: 'Física',
    incidence: 'Circuitos elétricos e óptica geométrica apareceram em 4 de 25 questões cada. A prova também pede a tradução de descrições experimentais em equações, como no problema de dilatação.',
    approach: 'Identifique o que foi medido e o que deve ser inferido. Quando recipiente e fluido mudam ao mesmo tempo, escreva as duas variações antes de usar o volume transbordado.',
    paper: 'specifics', item: 'Questão 12', page: 14,
    problem: 'Uma proveta cheia de 500 cm³ aquece de 15 °C a 75 °C e transbordam 6 cm³. O coeficiente volumétrico do vidro é 27 × 10⁻⁶ °C⁻¹.',
    steps: [
      'Item a. Um intervalo de 1 K equivale a 1 °C, logo γvidro = 27 × 10⁻⁶ K⁻¹. Como Δ°F = 1,8 Δ°C, divida o coeficiente por 1,8 e obtenha 15 × 10⁻⁶ °F⁻¹.',
      'Item b. O volume derramado é a expansão do líquido menos o aumento da capacidade da proveta. Assim, γaparente = 6/(500 × 60) = 2,0 × 10⁻⁴ °C⁻¹.',
      'Some o coeficiente do vidro ao aparente para recuperar o coeficiente real. O resultado é 2,27 × 10⁻⁴ °C⁻¹.',
    ],
    answer: 'a) 27 × 10⁻⁶ K⁻¹ e 15 × 10⁻⁶ °F⁻¹. b) 2,27 × 10⁻⁴ °C⁻¹.',
  },
  {
    subject: 'Matemática',
    incidence: 'Combinatória, proporcionalidade, geometria plana, geometria espacial e trigonometria apareceram em 3 de 25 itens cada.',
    approach: 'Em contagem, separe as escolhas livres das características fixas. Multiplique as opções independentes dentro de um caso e some os casos mutuamente exclusivos.',
    paper: 'specifics', item: 'Questão 16', page: 18,
    problem: 'A caixa contém todos os prismas que combinam 2 materiais, 4 alturas, 4 cores e 5 bases. Determine a probabilidade de sair um prisma de plástico e não azul e conte os prismas que diferem em exatamente duas características de um prisma de referência.',
    steps: [
      'Item a. Há 2 × 4 × 4 × 5 = 160 prismas. Fixe plástico e permita três cores: 1 × 4 × 3 × 5 = 60 casos. A probabilidade é 60/160 = 3/8.',
      'Item b. Para cada atributo que muda, retire a opção do prisma de referência. Restam 1 material, 3 alturas, 3 cores e 4 bases.',
      'Escolha o par que muda e mantenha os outros dois atributos fixos. Some os seis produtos: 1×3 + 1×3 + 1×4 + 3×3 + 3×4 + 3×4 = 43. Cada prisma pertence a um único caso, identificado pelo par alterado.',
    ],
    answer: 'a) 3/8. b) 43 prismas.',
  },
];

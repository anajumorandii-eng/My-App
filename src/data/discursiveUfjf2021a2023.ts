// PISM (UFJF), Módulo III, caderno de Saúde, edições de 2021 a 2023. Separado
// de discursiveUfjf.ts só pelo tamanho: quem monta as questões é o de lá.

import type { Entrada } from './discursiveUfjf';

const SEM_FIGURA = 'A imagem original não foi reproduzida; a descrição entre colchetes traz o que é preciso para responder.';
const ABREVIADO = 'O texto foi abreviado; as reticências entre colchetes marcam os cortes.';

const TEXTO_GUERRA = 'Texto 1: trechos de “Crianças e guerras, crianças nas guerras”, de Anete Abramowicz e Maria Cristina Gouvêa (Jornal da Ciência, 2022, adaptado).\n\n“As guerras contemporâneas não são apenas entre países. Há as guerras civis, que são contra a própria população, vinculadas a uma espécie de guerra ‘biológica’, como sugere Alliez e Lazzarato (2016). [...]\n\nQuando discutimos e escrevemos sobre as guerras, as crianças nunca aparecem como protagonistas. [...] Segundo a UNICEF: ‘a maior parte das crianças soldadas sofrem de pesadelos, de estado de pânico, de insônia, por muito tempo, mesmo depois de serem desmobilizadas’. [...]\n\nAs crianças não passam de territórios de disputas e fazem parte dos artefatos de guerra. Não todas as crianças: em geral, as negras e pobres. As meninas também sofrem violações sexuais e são ‘frequentemente vítimas de violações sistemáticas ou contaminadas intencionalmente pelo vírus da aids – sob os olhos de pessoas de suas proximidades. Acontece também que as meninas e as mulheres sejam sequestradas e vítimas de abusos durante anos. Muitas delas não voltam jamais’. Ou seja, o corpo da mulher, da menina e da criança são territórios da guerra. [...]”';

export const y2023: Entrada[] = [
  {
    code: 'p01', topicId: 'por_texto', topic: 'Argumentos que sustentam uma opinião',
    prompt: TEXTO_GUERRA,
    items: [[
      'Com que argumentos as autoras do texto “Crianças e guerras, crianças nas guerras” sustentam a opinião emitida no 3º parágrafo de que “[...] o corpo da mulher, da menina e da criança são territórios da guerra.”?',
      'As autoras se apoiam em três violências sofridas por mulheres e meninas nos conflitos: as violações sexuais, repetidas e cometidas com o conhecimento de pessoas próximas; a contaminação intencional pelo vírus da aids; e os sequestros seguidos de anos de abuso, dos quais muitas não voltam. Esses fatos sustentam a metáfora do “território”: o corpo delas é invadido e ocupado, como se faz com as terras do inimigo.',
      ['Violações sexuais, com conhecimento de pessoas próximas.', 'Contaminação intencional pelo vírus da aids.', 'Sequestros e abusos por anos.'],
    ]],
    note: ABREVIADO,
  },
  {
    code: 'p02', topicId: 'por_texto', topic: 'Argumento de autoridade',
    prompt: TEXTO_GUERRA,
    items: [[
      'Retire do texto um trecho que contenha um argumento de autoridade e explique a intenção discursiva de usá-lo.',
      'Trecho: “Segundo a UNICEF: ‘a maior parte das crianças soldadas sofrem de pesadelos, de estado de pânico, de insônia, por muito tempo, mesmo depois de serem desmobilizadas’.” Ao citar uma instituição reconhecida na defesa da infância, as autoras mostram que a afirmação tem respaldo de quem estuda o assunto e não é só opinião delas. Isso dá credibilidade ao texto e fortalece a tese.',
      ['Transcreve um trecho com citação de autoridade (UNICEF, Alliez e Lazzarato ou outro).', 'Intenção: dar credibilidade e reforçar o argumento.'],
    ]],
    note: ABREVIADO,
  },
  {
    code: 'p03', topicId: 'por_texto', topic: 'Tese e argumento histórico',
    prompt: 'Releia o trecho do 8º parágrafo de “Crianças e guerras, crianças nas guerras”, de Anete Abramowicz e Maria Cristina Gouvêa (Jornal da Ciência, 2022).\n\n“A participação das crianças nas guerras e conflitos armados não se reduz ao lugar de vítimas passivas, muitas vezes, ao longo da história, crianças e jovens tomam parte dos conflitos, em movimentos de resistência à opressão vivida pelas famílias e suas comunidades. Nos relatos de sobreviventes nos guetos da Segunda Guerra Mundial, é comum a referência à participação das crianças que, com seus corpos diminutos e ágeis, conseguiam fugir e trazer comida, muitas vezes garantindo a sobrevivência dos adultos.”',
    items: [
      ['Reescreva a tese presente no trecho destacado do texto.', 'As crianças não são apenas vítimas passivas das guerras: elas também agem e resistem nos conflitos.', ['A participação das crianças nas guerras vai além do papel de vítima passiva.']],
      ['Qual o tipo de argumento foi utilizado para defender esse ponto de vista? Qual efeito discursivo ao utilizá-lo?', 'Argumento histórico (alusão histórica). As autoras lembram as crianças que levavam comida aos guetos na Segunda Guerra Mundial. O efeito é dar força de prova à tese: um fato passado e conhecido mostra que a participação ativa das crianças já aconteceu e não é suposição.', ['Argumento histórico ou alusão histórica.', 'Efeito: comprovar a opinião com fatos passados e aumentar a força argumentativa.']],
    ],
  },
  {
    code: 'p04', topicId: 'por_red_estrutura_coesao', topic: 'Relação de sentido entre parágrafos',
    prompt: 'Releia o trecho do 8º e do 9º parágrafos de “Crianças e guerras, crianças nas guerras”, de Anete Abramowicz e Maria Cristina Gouvêa (Jornal da Ciência, 2022).\n\n“No contexto contemporâneo, as crianças e jovens se fazem presentes na Intifada Palestina, ao jogar pedras contra as forças de ocupação, corporificando a resistência a uma política de violência e terror contra a comunidade da qual participam. [...]\n\nA participação das crianças e jovens nos conflitos armados não se reduz à ação direta. Elas produzem poemas, vídeos, livros de história, desenhos, em que lançam mão da linguagem estética para narrar sua experiência de vida. São crianças que, no uso de diferentes linguagens, expõem as condições trágicas em que vivem a infância.”',
    items: [[
      'Qual a relação semântica entre o oitavo e o nono parágrafos do texto lido? Justifique sua resposta, indicando qual conjunção poderia ser acrescentada no início do último parágrafo para tornar explícita essa relação.',
      'A relação é de oposição. O oitavo parágrafo dá um exemplo de ação direta, as pedras atiradas contra as forças de ocupação. O nono limita essa ideia: afirma que a participação “não se reduz à ação direta” e apresenta outra forma dela, a de narrar o que viveram em poemas, vídeos e desenhos. A conjunção “porém” deixaria a relação explícita: “Porém, a participação das crianças e jovens nos conflitos armados não se reduz à ação direta”.',
      ['Relação de oposição ou contraste.', 'Contrapõe a ação direta às outras formas de participação.', 'Conjunção adversativa: porém, contudo, no entanto, entretanto.'],
    ]],
  },
  {
    code: 'p05', topicId: 'por_texto', topic: 'Charge: jogo de sentido com “bala”',
    prompt: '[Charge de Ivan Cabral, “Dia das Crianças”, em dois quadros. No primeiro, intitulado “Ontem”, um menino sorri ao receber um saco de doces e diz: “Oba! Balas!”. No segundo, “Hoje”, o menino sorri ao receber um colete militar e diz: “Oba! Um colete à prova de balas!”.]',
    items: [[
      'Explique a crítica da charge quanto aos presentes recebidos pela criança no passado e atualmente.',
      'A charge critica a violência que hoje atinge as crianças. O humor amargo vem dos dois sentidos de “bala”: no passado, a palavra era o doce, presente comum no Dia das Crianças; agora, é o projétil, e o presente passa a ser um colete para se proteger dele. A alegria do menino, igual nos dois quadros, aumenta o absurdo: a proteção contra tiros virou algo tão normal que a criança comemora.',
      ['Antes: bala como doce, presente comum da infância.', 'Hoje: bala como projétil, e a criança precisa de colete.', 'Crítica à violência a que as crianças estão expostas.'],
    ]],
    note: SEM_FIGURA,
  },
  {
    code: 'b01', topicId: 'bio_biotecnologia', topic: 'Insulina recombinante e plasmídeo',
    prompt: 'A clonagem de DNA em bactérias possibilitou a tecnologia do DNA recombinante permitindo a produção do primeiro hormônio sintético do mundo, a insulina. Segundo estimativas da Organização Mundial de Saúde, o número de portadores de Diabetes chega a quase 200 milhões de pessoas, representando 9% da mortalidade mundial e sendo a 12ª causa de morte no mundo. A técnica de DNA recombinante consiste no isolamento de genes de interesse, conduzidos por técnicas de clonagem molecular. A sequência de interesse é inserida pela enzima DNA ligase ao componente bacteriano; os fragmentos de DNA são incorporados ao genoma do microrganismo, modificando-o. O DNA agora é chamado de DNA recombinante, o qual é introduzido nas bactérias que se multiplicam e podem produzir essas novas moléculas recombinantes.',
    items: [
      ['Qual componente bacteriano torna possível um organismo unicelular procarioto produzir a insulina recombinante?', 'O plasmídeo, pequena molécula de DNA circular, separada do cromossomo da bactéria. Ele funciona como vetor: recebe o gene humano da insulina, entra na bactéria e se replica com ela, que passa a transcrever e traduzir esse gene em seus ribossomos.', ['Plasmídeo (vetor, DNA circular).']],
      ['Qual a vantagem do processo da clonagem gênica para o tratamento de doenças como o Diabetes?', 'Produzir a proteína em grande quantidade, com pureza e custo menor, já que as bactérias se multiplicam depressa. Além disso, a insulina obtida tem a mesma sequência da humana e provoca menos reações do que a extraída de bois e porcos, usada antes.', ['Uma vantagem: produção em larga escala, menor chance de rejeição ou menos efeitos colaterais.']],
    ],
  },
  {
    code: 'b02', topicId: 'bio_ecologia', topic: 'Mudanças climáticas e gases de efeito estufa',
    prompt: 'Petrópolis é um município serrano fluminense que está a menos de 100 km de Juiz de Fora. Em fevereiro de 2022, houve um temporal que matou cerca de 240 pessoas. Segundo reportagem da CNN Brasil, ambientalistas explicaram a situação com expressões como a “ponta do iceberg” e um “pedaço do problema ambiental no mundo”. “A tragédia na cidade de Petrópolis foi causada em função do maior volume de chuvas já registrado na história do município em 24 horas”, de acordo com o Cemaden, que faz o mapeamento da região desde 1972.\n\nSobre o tema em questão:',
    items: [
      ['Cite DOIS grandes impactos previstos para o planeta Terra a partir das mudanças climáticas.', '1) Derretimento de geleiras e elevação do nível do mar, que inunda áreas costeiras e saliniza reservas de água doce. 2) Eventos extremos mais frequentes e intensos, como tempestades, secas e ondas de calor. Também podem ser citados a perda de biodiversidade, os prejuízos à agricultura e a expansão de doenças transmitidas por insetos.', ['Dois impactos: degelo e aumento do nível do mar, eventos extremos, secas, perda de biodiversidade, prejuízo à agricultura, mais doenças.']],
      ['Cite TRÊS gases relacionados ao efeito estufa.', 'Dióxido de carbono (CO₂), metano (CH₄) e óxido nitroso (N₂O). Também servem os CFCs, o ozônio e o vapor de água.', ['Três gases, como CO₂, CH₄ e N₂O.']],
    ],
  },
  {
    code: 'b03', topicId: 'bio_ecologia', topic: 'Sucessão ecológica depois do incêndio',
    prompt: 'João se lembrava das histórias de seu bisavô. Uma delas era sobre um incêndio que dizimou a mata nativa da região aonde ele havia chegado décadas antes. A fumaça causou problemas de saúde, a fome aumentou com a morte de plantas e animais, e os moradores foram embora. Alguns anos depois, o bisavô voltou e encontrou a terra coberta por gramíneas e pequenos arbustos, com muitos pássaros e pequenos animais. Os donos das terras resolveram, então, implantar uma área de preservação permanente, para que a natureza pudesse se regenerar.\n\nO bisavô representou a história nos quadros de 1 a 6 da figura. Hoje, João a conta ao filho com mais dois quadros, o 7 e o 8. [1: floresta; 2 e 3: fogo; 4: solo sem vegetação; 5: gramíneas; 6: arbustos; 7: árvores jovens; 8: floresta com árvores altas e arbustos.]\n\nObservando a figura e acompanhando a história contada, responda as questões a seguir.',
    figures: [['b03', 'Oito quadros: floresta, incêndio em dois quadros, solo nu, gramíneas, arbustos, árvores jovens e floresta madura. Figura de Katelyn Murphy, Wikimedia Commons, licença CC BY-SA 3.0, em tons de cinza como na prova.']],
    items: [
      ['O fenômeno ecológico que ocorreu na região, de acordo com a sequência dos acontecimentos mostrados na figura, caracteriza-se como uma sucessão primária ou secundária? Explique a diferença entre elas.', 'Secundária. Ela ocorre em área que já foi ocupada por uma comunidade e a perdeu, mas em que o solo continua ali, com nutrientes, sementes e microrganismos, como depois de um incêndio. A sucessão primária começa em local que nunca teve comunidade estabelecida e não tem solo formado, como rocha nua ou lava resfriada; por isso, é mais lenta e depende de pioneiros como os liquens.', ['Sucessão secundária.', 'Primária: ambiente antes não habitado, sem condições favoráveis.', 'Secundária: área antes ocupada por uma comunidade que foi suprimida.']],
      ['Explique como ocorre a variação da biomassa, da diversidade das espécies e da produtividade primária líquida (fotossíntese e respiração) na comunidade AO LONGO dos quadros 5 a 8.', 'A biomassa aumenta, porque a vegetação cresce de gramíneas a árvores altas. A diversidade também tende a aumentar, pois surgem mais nichos e recursos. A produtividade primária líquida diminui: no início, a fotossíntese supera muito a respiração, e o excedente vira crescimento; na floresta madura, a respiração da grande biomassa consome quase tudo o que a fotossíntese produz, e a diferença se aproxima de zero.', ['Biomassa aumenta.', 'Diversidade aumenta.', 'Produtividade primária líquida diminui, porque a respiração se aproxima da fotossíntese.']],
    ],
    note: 'O relato foi resumido.',
  },
  {
    code: 'b04', topicId: 'bio_ecologia', topic: 'Capacidade de suporte e resistência ambiental',
    prompt: 'O gráfico demonstra o crescimento de uma população acompanhada durante alguns anos no Núcleo de Integração Acadêmica para a Sustentabilidade Sócio Ambiental (NIASSA-UFJF). A análise do gráfico mostra que a curva de crescimento real (b) não acompanha a curva de crescimento em condições ideais (a).\n\n[I: linha horizontal tracejada em torno da qual a curva real oscila. II: área hachurada entre a curva ideal e a curva real.]\n\nSobre o gráfico responda.',
    figures: [['b04', 'Gráfico do tamanho populacional pelo tempo. A curva (a) cresce sem parar; a curva (b) cresce em S e oscila em torno da linha tracejada (I). A área entre as duas é indicada por (II).']],
    items: [
      ['Quem é o fator I no gráfico?', 'A capacidade de suporte (carga biótica máxima): o maior tamanho de população que o ambiente consegue sustentar com os recursos disponíveis.', ['Capacidade de suporte ou carga biótica máxima.']],
      ['Quem é o fator II no gráfico?', 'A resistência ambiental (resistência do meio): o conjunto de fatores que freiam o crescimento, como falta de alimento e de espaço, competição, predação, parasitismo e doenças. É ela que afasta a curva real da ideal.', ['Resistência ambiental ou do meio.']],
      ['O que acontece com uma população que ultrapassa muito os limites estabelecidos pelo fator I?', 'Os recursos se esgotam mais depressa do que se renovam. A mortalidade aumenta, a natalidade cai e a população diminui bruscamente, podendo até se extinguir no local.', ['Queda acentuada da população ou extinção.']],
    ],
  },
  {
    code: 'b05', topicId: 'bio_ecologia', topic: 'Espécies exóticas invasoras',
    prompt: 'As espécies exóticas invasoras são a segunda causa de perda de biodiversidade no mundo. No Havaí, conhecido como a “capital mundial da extinção”, centenas de espécies de caracóis terrestres foram extintas, em razão da introdução de espécies exóticas tais como ratos (Rattus rattus), o camaleão (Trioceros jacksonii) e o caracol (Euglandina rosea), que foi importado da Flórida com o objetivo de controlar o caramujo gigante africano (Lissachatina fulica).',
    items: [
      ['Cite TRÊS formas pelas quais as espécies exóticas invasoras podem levar à redução do tamanho populacional das espécies nativas, podendo causar até mesmo sua extinção.', '1) Predação das espécies nativas, que não têm defesas contra um predador desconhecido. 2) Competição por alimento, abrigo ou locais de reprodução. 3) Introdução de parasitas e doenças contra os quais as nativas não têm resistência. Também vale a hibridização, que dilui o patrimônio genético da espécie nativa.', ['Três entre: predação, competição por alimento, competição por locais de reprodução, patógenos e parasitas, hibridização, amensalismo.']],
      ['Cite UM fator relacionado à cadeia trófica que dificulta o controle e a erradicação de espécies exóticas invasoras.', 'A falta de predadores e de outros inimigos naturais no novo ambiente: nada controla sua população, que cresce livremente.', ['Ausência de predadores ou inimigos naturais.']],
      ['Cite DOIS outros fatores resultantes da ação humana que podem levar à extinção de espécies.', 'Destruição de habitats, por desmatamento, queimadas e represas, e caça ou pesca predatória. Também servem a poluição e as mudanças climáticas causadas pela emissão de gases de efeito estufa.', ['Dois entre: destruição de habitat, poluição, caça ou pesca excessiva, mudanças climáticas.']],
    ],
  },
  {
    code: 'f01', topicId: 'fis_circuitos', topic: 'Motor elétrico: corrente, resistência e energia',
    prompt: 'Em um resistor há a transformação de energia elétrica em energia térmica; já em um motor elétrico há a conversão também de energia elétrica em energia térmica e principalmente em energia mecânica. Motores elétricos acionam aparelhos domésticos como liquidificadores, aspiradores, máquinas de lavar, etc. Um exemplo de motor elétrico que pode trazer vários benefícios por ser menos poluente e mais silencioso é o do carro elétrico.\n\nNa maioria desses motores há plaquinhas com informações sobre alguns valores específicos do aparelho; dois desses valores são a potência elétrica e a tensão na qual deverá ser ligado o aparelho. Sabendo que para um determinado motor esses valores são de 1100 W e 110 V, respectivamente:\n\n[Orientação do caderno: a resposta sem desenvolvimento ou justificativa não é considerada.]',
    items: [
      ['Determine a corrente que irá passar pelo motor.', 'P = V·i, logo i = 1100/110 = 10 A.', ['Usa P = Vi.', 'i = 10 A.']],
      ['Se 20% da energia elétrica é transformada em energia térmica, calcule a resistência interna do motor.', 'A potência dissipada como calor é 0,20 × 1100 = 220 W. Como P = R·i², R = 220/10² = 2,2 Ω. Não se pode usar R = V/i, que daria 11 Ω, porque a maior parte da energia não vira calor.', ['Potência térmica de 220 W.', 'Usa P = Ri².', 'R = 2,2 Ω.']],
      ['Supondo que o motor fique ligado durante 1h, determine o valor da energia que será transformada em energia mecânica (mais especificamente energia cinética).', 'Os outros 80% são potência mecânica: 0,80 × 1100 = 880 W. Em 1 h = 3600 s, E = 880 × 3600 ≈ 3,17 × 10⁶ J (0,88 kWh).', ['Potência mecânica de 880 W.', 'E ≈ 3,17 × 10⁶ J.']],
    ],
  },
  {
    code: 'f02', topicId: 'fis_circuitos', topic: 'Capacitor do desfibrilador',
    prompt: 'Um desfibrilador é um aparelho eletroeletrônico que envia fortes correntes elétricas (choques) ao coração para fazê-lo voltar ao ritmo normal após sofrer uma fibrilação (frequência cardíaca irregular) ou uma parada cardíaca. Esse aparelho consegue acumular e descarregar certa quantidade de carga elétrica em um curto intervalo de tempo e tem em seu circuito interno um elemento denominado capacitor elétrico que é essencial para essa aplicação. Para os cálculos a seguir, considere que o capacitor tenha uma capacitância de 20 µF.\n\n[Orientação do caderno: a resposta sem desenvolvimento ou justificativa não é considerada.]',
    items: [
      ['Sabendo que as pás do desfibrilador estão ligadas ao aparelho diretamente nos polos do capacitor carregado, e que a diferença de potencial entre esses polos é de 110 V, determine o valor da carga elétrica que será descarregada quando as pás forem colocadas no peito, próximas ao coração de uma pessoa.', 'Q = C·V = 20 × 10⁻⁶ × 110 = 2,2 × 10⁻³ C (2,2 mC).', ['Usa Q = CV.', 'Q = 2,2 × 10⁻³ C.']],
      ['Considerando que a taxa de descarga de cargas elétricas é constante no tempo e que esse processo de descarga demora um intervalo de tempo de 0,02 s, determine o valor da corrente elétrica que passará na pele entre as pás colocadas no peito.', 'i = Q/Δt = 2,2 × 10⁻³/0,02 = 0,11 A.', ['Usa i = Q/Δt.', 'i = 0,11 A.']],
      ['Qual a resistência elétrica da pele?', 'Pela lei de Ohm, R = V/i = 110/0,11 = 1000 Ω.', ['Usa V = Ri.', 'R = 1000 Ω.']],
    ],
    note: 'A prova supõe tensão e corrente constantes durante a descarga. Em um capacitor real, as duas diminuem com o tempo. A foto do aparelho não é necessária e ficou de fora.',
  },
  {
    code: 'f03', topicId: 'fis_fisica_moderna', topic: 'Relatividade: dilatação do tempo e contração do espaço',
    prompt: 'A Teoria da Relatividade Restrita ou Teoria Especial da Relatividade, publicada pela primeira vez por Albert Einstein em 1905, modificou as ideias clássicas do espaço e do tempo que deixam de ser absolutos e passam a ser relativos. Baseando-se nessa Teoria, resolva o problema exposto abaixo.\n\nUma nave espacial, vindo em direção à Terra, está passando próximo ao Sol com uma velocidade de aproximação em relação à Terra de V = 3c/5 (c é a velocidade da luz no vácuo). Considerando que o Sol e a Terra estão em repouso um em relação ao outro e separados por uma distância L, determine:\n\nFormulário: Δt(próprio) = Δt·√(1 − v²/c²); Δx = Δx(próprio)·√(1 − v²/c²).\n\n[Orientação do caderno: a resposta sem desenvolvimento ou justificativa não é considerada.]',
    items: [
      ['O tempo de viagem da nave entre o Sol e a Terra medido por um observador fixo na Terra.', 'Para quem está na Terra, a nave percorre L com velocidade 3c/5: Δt = L/(3c/5) = 5L/(3c).', ['Δt = L/v.', '5L/(3c).']],
      ['O tempo de viagem da nave entre o Sol e a Terra medido por um observador fixo na nave.', 'A nave está presente nos dois eventos (passar pelo Sol e chegar à Terra), então mede o tempo próprio. Com v = 3c/5, √(1 − 9/25) = 4/5. Δt(próprio) = (4/5) × 5L/(3c) = 4L/(3c), menor que o medido na Terra.', ['Fator √(1 − v²/c²) = 4/5.', '4L/(3c).']],
      ['O espaço percorrido pela nave entre Sol e a Terra medido por um observador fixo na nave.', 'L é a distância própria, medida por quem está em repouso em relação ao Sol e à Terra. Na nave ela aparece contraída: L × 4/5 = 4L/5. Confere com o item anterior: (3c/5) × 4L/(3c) = 4L/5.', ['Contração do comprimento.', '4L/5.']],
    ],
  },
  {
    code: 'f04', topicId: 'fis_eletromagnetismo', topic: 'Filtro de Wien e implantação iônica',
    prompt: 'Nos laboratórios do Grupo de pesquisa de Física Atômica e Molecular da UFJF existem diversos equipamentos. Um, em especial, é responsável por realizar implantação iônica no qual íons são gerados, em repouso, e acelerados em direção a um alvo, onde se pretende implantá-los. A distância entre fonte e alvo é de 3 m. Em razão da massa dos íons e de sua energia cinética, pode-se controlar a profundidade da implantação. Um dos íons utilizados é o de Li⁺ (massa 1 × 10⁻²⁸ kg e carga +e). Em um primeiro momento os íons são acelerados por uma diferença de potencial de 5,62 kV, sendo a linha de aceleração retilínea. Em seguida entram (com velocidade constante) em uma região onde atua um campo magnético constante de 0,5 T, perpendicular à linha de progressão dos íons. Nessa mesma região, um campo elétrico perpendicular à linha de progressão e ao campo magnético é aplicado. Desta forma é criado um filtro de Wien, apresentado na figura, e apenas os íons desejados colidem com o alvo. Considerando que não existem perdas de energia e que a carga do elétron é igual a 1,6 × 10⁻¹⁹ C, responda.\n\n[Orientação do caderno: a resposta sem desenvolvimento ou justificativa não é considerada.]',
    figures: [['f04', 'Íon positivo com velocidade para a direita entra entre duas placas. O campo elétrico aponta para cima e o campo magnético sai da página. À direita, uma fenda.']],
    items: [
      ['Qual a energia cinética dos íons quando eles saem da região de aceleração?', 'O íon parte do repouso, e o trabalho da força elétrica vira energia cinética: K = e·V = 1,6 × 10⁻¹⁹ × 5620 ≈ 9,0 × 10⁻¹⁶ J.', ['Usa K = eV.', 'K ≈ 9,0 × 10⁻¹⁶ J.']],
      ['Qual deve ser o campo elétrico aplicado para que os íons atravessem o acelerador sem sofrer desvios?', 'Velocidade: v = √(2K/m) = √(2 × 9,0 × 10⁻¹⁶/10⁻²⁸) ≈ 4,2 × 10⁶ m/s. Para não haver desvio, a força elétrica equilibra a magnética: q·E = q·v·B, logo E = v·B = 4,2 × 10⁶ × 0,5 ≈ 2,1 × 10⁶ V/m, para cima na figura, pois a força magnética aponta para baixo.', ['v = √(2eV/m) ≈ 4,2 × 10⁶ m/s.', 'Condição E = vB.', 'E ≈ 2,1 × 10⁶ V/m.']],
    ],
    note: 'A resposta oficial traz K = 9 × 10¹² J, v = 3,24 × 10⁶ m/s e E = 1,62 × 10⁶ N/C, valores que não saem dos dados da prova; aqui estão os resultados recalculados. A massa informada também não é a do lítio real, de cerca de 1,2 × 10⁻²⁶ kg.',
  },
  {
    code: 'f05', topicId: 'fis_ondulatoria', topic: 'Efeito Doppler na Fórmula 1',
    prompt: 'Durante o grande prêmio de Fórmula 1 de São Paulo, Newtinho observa fascinado os carros “rasgando a reta principal”, com velocidade máxima de 330 km/h. Um fato que chamou a atenção de Newtinho foi que o som do motor, ouvido quando o carro se aproximava de onde ele estava, era diferente de quando o carro se afastava. Newtinho já tinha ouvido falar do Efeito Doppler, segundo o qual “a frequência se altera em função do movimento relativo entre a fonte sonora e observador”. Sabendo que a frequência do som do motor é de 850 Hz (medido quando o carro está parado), a velocidade do som é de 340 m/s e que Newtinho estava em repouso em relação à pista, calcule:\n\n[Orientação do caderno: a resposta sem desenvolvimento ou justificativa não é considerada.]',
    items: [
      ['A frequência aparente percebida por Newtinho quando o carro se aproxima dele.', '330 km/h = 330/3,6 ≈ 91,7 m/s. Com a fonte se aproximando do observador parado, f’ = f·v/(v − v_fonte) = 850 × 340/(340 − 91,7) ≈ 1164 Hz, som mais agudo que o do carro parado.', ['Converte 330 km/h em 91,7 m/s.', 'Usa o denominador v − v_fonte.', 'f’ ≈ 1164 Hz.']],
      ['O comprimento de onda, associado à frequência percebida por Newtinho, quando o carro se afasta dele.', 'Com o carro se afastando, f” = 850 × 340/(340 + 91,7) ≈ 669,5 Hz. O som continua a 340 m/s: λ = v/f” = 340/669,5 ≈ 0,51 m.', ['f” ≈ 670 Hz, com v + v_fonte.', 'Usa λ = v/f.', 'λ ≈ 0,51 m.']],
    ],
    note: 'No item b, a resposta oficial registra só a frequência (669,6 Hz); o comprimento de onda pedido foi calculado aqui.',
  },
  {
    code: 'q01', topicId: 'qui_cinetica', topic: 'Síntese da amônia: curvas e velocidade média',
    prompt: 'A amônia é produzida pelo conhecido processo Haber-Bosch a partir dos gases nitrogênio e hidrogênio, segundo a equação (não balanceada) a seguir:\n\nN₂(g) + H₂(g) → NH₃(g)\n\nO gráfico se refere às concentrações de reagentes e produto para um experimento de síntese da amônia.\n\n[Curva A: cai de 1,92 mol/L no início para 0,96 aos 60 min. Curva B: cai de 0,64 para 0,32 aos 60 min. Curva C: sobe de zero para 0,64 aos 60 min e 0,96 aos 120 min.]\n\nCom base nesses dados:',
    figures: [['q01', 'Gráfico da concentração, em mol/L, pelo tempo, de 0 a 180 min, com as curvas A e B decrescentes e C crescente. Os pontos usados na resolução estão no enunciado.']],
    items: [
      ['Escreva a equação balanceada da síntese da amônia.', 'N₂(g) + 3 H₂(g) → 2 NH₃(g).', ['Coeficientes 1, 3 e 2.']],
      ['Associe as curvas A, B e C com as substâncias N₂, H₂ e NH₃.', 'A: H₂. B: N₂. C: NH₃. O produto é a única curva que cresce a partir de zero. Entre os reagentes, o H₂ é consumido três vezes mais depressa que o N₂: em 60 min, A perde 0,96 mol/L e B perde 0,32.', ['A: H₂.', 'B: N₂.', 'C: NH₃.']],
      ['Qual a velocidade média de consumo de H₂ entre 0 e 60 minutos?', 'v = |0,96 − 1,92|/60 = 0,96/60 = 0,016 mol·L⁻¹·min⁻¹.', ['Variação de 0,96 mol/L em 60 min.', '0,016 mol·L⁻¹·min⁻¹.']],
      ['Qual a velocidade média de formação de NH₃ entre 60 e 120 minutos?', 'v = (0,96 − 0,64)/(120 − 60) = 0,32/60 ≈ 0,0053 mol·L⁻¹·min⁻¹.', ['Variação de 0,32 mol/L em 60 min.', '0,0053 mol·L⁻¹·min⁻¹.']],
    ],
  },
  {
    code: 'q02', topicId: 'qui_eletroquimica', topic: 'Reatividade de metais e montagem de pilha',
    prompt: 'Os béqueres representados contêm soluções salinas na concentração de 1,0 mol/L na temperatura de 25 °C. Em cada um dos béqueres encontramos uma placa metálica mergulhada na solução.\n\n[Cu em FeSO₄: não reage. Zn em FeSO₄: reage. Fe em ZnSO₄: não reage. Cu em ZnSO₄: não reage. Zn em CuSO₄: reage. Fe em CuSO₄: reage.]\n\nCom base na reatividade representada em cada frasco, responda ao que se pede:',
    figures: [['q02', 'Seis béqueres com uma placa de cobre, zinco ou ferro em solução de FeSO₄, ZnSO₄ ou CuSO₄, com a indicação “reage” ou “não reage”, descrita no enunciado.']],
    items: [
      ['Escreva as equações químicas referentes às reações ocorridas.', 'Zn(s) + FeSO₄(aq) → ZnSO₄(aq) + Fe(s)\nZn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)\nFe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)', ['Zn com Fe²⁺.', 'Zn com Cu²⁺.', 'Fe com Cu²⁺.']],
      ['Coloque os metais em ordem crescente de potencial de redução.', 'Zinco < ferro < cobre. O zinco cede elétrons aos íons dos outros dois metais, portanto tem o menor potencial de redução. O cobre não reage com os íons de nenhum deles e tem o maior.', ['Zn < Fe < Cu.']],
      ['Escreva as equações químicas dos processos que ocorrem em uma pilha que associa dois desses materiais, indicando o cátodo e o ânodo.', 'Pilha de zinco e cobre:\nÂnodo (oxidação): Zn(s) → Zn²⁺(aq) + 2 e⁻\nCátodo (redução): Cu²⁺(aq) + 2 e⁻ → Cu(s)\nTambém servem as pilhas zinco-ferro (ânodo de zinco) e ferro-cobre (ânodo de ferro).', ['Ânodo: oxidação do metal de menor potencial de redução.', 'Cátodo: redução do íon de maior potencial.', 'Semirreações balanceadas.']],
    ],
  },
  {
    code: 'q03', topicId: 'qui_organica_reacoes', topic: 'Alcenos: quiralidade, adição e isomeria',
    prompt: 'Considere a estrutura química dos alcenos a seguir:\n\n[I: CH₂=CHCH₂CH₃, 1-buteno. II: (CH₃)₃C–CH₂–C(CH₃)=CH–CH₂CH₂CH₃. III: (CH₃)₂C=CH–CH(CH₃)₂. IV: C₆H₅–C(CH₃)=C(CH₃)–C₆H₅.]',
    figures: [['q03', 'Fórmulas de linha de quatro alcenos, numerados de I a IV e descritos no enunciado.']],
    items: [
      ['Cite o alceno que formaria, por hidrogenação catalítica, um hidrocarboneto opticamente ativo e escreva a estrutura química do hidrocarboneto opticamente ativo.', 'O alceno II. A hidrogenação forma (CH₃)₃C–CH₂–CH(CH₃)–CH₂CH₂CH₂CH₃ (2,2,4-trimetil-octano). O carbono 4 fica ligado a quatro grupos diferentes: H, CH₃, neopentila e butila.', ['Alceno II.', 'Estrutura do 2,2,4-trimetil-octano, com o carbono 4 quiral.']],
      ['Escreva o produto principal da reação entre 1 mol de HCl e 1 mol do 2,4-dimetil-2-buteno (composto III).', '(CH₃)₂CCl–CH₂–CH(CH₃)₂, o 2-cloro-2,4-dimetilpentano. Pela regra de Markovnikov, o H vai para o carbono da dupla que já tem hidrogênio, e o Cl para o outro, onde se forma o carbocátion terciário.', ['Cl no carbono com os dois CH₃ da dupla.', 'Estrutura (CH₃)₂CCl–CH₂–CH(CH₃)₂.']],
      ['Álcoois podem ser obtidos pela reação de hidratação de alcenos, catalisada por ácido sulfúrico. Dê a equação química balanceada da reação de hidratação catalisada do 1-buteno, mostrando o produto de adição segundo a regra de Markovnikov.', 'CH₂=CHCH₂CH₃ + H₂O → CH₃CH(OH)CH₂CH₃, com H₂SO₄ como catalisador, escrito sobre a seta. O produto é o butan-2-ol: o OH fica no carbono menos hidrogenado da dupla.', ['Reagentes: 1-buteno e água; H₂SO₄ como catalisador.', 'Produto: butan-2-ol.']],
      ['Escreva a estrutura química de um dos alcenos que apresenta isomeria geométrica (cis-trans).', 'Alceno II, (CH₃)₃C–CH₂–C(CH₃)=CH–CH₂CH₂CH₃, ou alceno IV, C₆H₅–C(CH₃)=C(CH₃)–C₆H₅. Neles, cada carbono da dupla tem dois grupos diferentes. Em I e III, um dos carbonos da dupla tem dois grupos iguais, e a isomeria não existe.', ['Alceno II ou IV.', 'Estrutura correta.']],
    ],
    note: 'A prova chama o composto III de “2,4-dimetil-2-buteno”, mas a estrutura desenhada tem cinco carbonos na cadeia principal: é o 2,4-dimetil-2-penteno.',
  },
  {
    code: 'q04', topicId: 'qui_equilibrio', topic: 'Indicador ácido-base e Le Chatelier',
    prompt: 'Considere um béquer contendo uma solução aquosa de um ácido fraco cuja fórmula genérica seja HA. Neste béquer é estabelecido o equilíbrio abaixo:\n\nHA(aq) + H₂O(l) ⇌ H₃O⁺(aq) + A⁻(aq)\n\nA espécie HA tem coloração azul e a espécie A⁻ tem coloração verde. Com base nessas informações responda as questões abaixo:',
    items: [
      ['Qual é a expressão para a constante de dissociação (Ka) desse ácido?', 'Ka = [H₃O⁺]·[A⁻]/[HA]. A água, que é o solvente, não entra na expressão.', ['Numerador: [H₃O⁺][A⁻].', 'Denominador: [HA].']],
      ['Explique por que a solução adquire a coloração verde quando uma solução aquosa de hidróxido de sódio é adicionada ao béquer contendo o ácido HA.', 'Os íons OH⁻ da base reagem com H₃O⁺ e formam água. Com menos H₃O⁺, o equilíbrio se desloca para a direita para repô-lo: HA (azul) é consumido e A⁻ (verde) se forma, até predominar.', ['OH⁻ consome H₃O⁺.', 'O equilíbrio se desloca para a direita.', 'Aumenta a concentração de A⁻, verde.']],
      ['Explique por que a solução adquire a coloração azul quando vinagre é adicionado ao béquer contendo o ácido HA.', 'O vinagre contém ácido acético, que aumenta a concentração de H₃O⁺. O equilíbrio se desloca para a esquerda para consumir o excesso: A⁻ se une ao H⁺ e forma HA, azul, que passa a predominar.', ['O ácido aumenta a concentração de H₃O⁺.', 'O equilíbrio se desloca para a esquerda.', 'Aumenta a concentração de HA, azul.']],
    ],
  },
  {
    code: 'q05', topicId: 'qui_organica_fundamentos', topic: 'Hexano: estrutura, combustão e aromatização',
    prompt: 'A Petrobrás é um dos maiores produtores nacionais de hexano, derivado do petróleo aplicado, principalmente, na extração de óleos vegetais, na formulação de colas e adesivos, assim como na fabricação de produtos para limpeza industrial e desengraxe. Ele é um produto inflamável, com alto poder de solvência e secagem muito rápida, e por isso é também usado na fabricação de um hidrocarboneto aromático de grande importância comercial, segundo a equação:\n\nC₆H₁₄(l) → A + 4 H₂(g)\n\nSobre o hexano e seus compostos, responda ao que se pede:',
    items: [
      ['Escreva a fórmula estrutural do hexano, contendo todos os átomos e suas ligações.', 'Cadeia aberta de seis carbonos com ligações simples. Cada carbono das pontas tem três H, e cada um dos quatro do meio tem dois: H₃C–CH₂–CH₂–CH₂–CH₂–CH₃. Na resposta, todas as 14 ligações C–H e as 5 ligações C–C devem aparecer desenhadas.', ['Seis carbonos em cadeia reta.', '14 hidrogênios, com todas as ligações desenhadas.']],
      ['Apresente a equação balanceada da reação de combustão completa do hexano, contendo os estados físicos de todos os reagentes e produtos.', 'C₆H₁₄(l) + 19/2 O₂(g) → 6 CO₂(g) + 7 H₂O(g). Com coeficientes inteiros: 2 C₆H₁₄(l) + 19 O₂(g) → 12 CO₂(g) + 14 H₂O(g). A água também pode aparecer como líquida.', ['Produtos: CO₂ e H₂O.', 'Coeficientes 1, 19/2, 6 e 7 (ou múltiplos).', 'Estados físicos indicados.']],
      ['Escreva o nome, a fórmula molecular e a fórmula estrutural (contendo todos os átomos e suas ligações) da substância A.', 'Benzeno, C₆H₆: C₆H₁₄ perde 4 H₂, isto é, 8 átomos de H. Estrutura: anel de seis carbonos com ligações simples e duplas alternadas, e um H ligado a cada carbono.', ['Benzeno.', 'C₆H₆.', 'Anel com três duplas alternadas e um H em cada carbono.']],
    ],
  },
];

export const y2022: Entrada[] = [
  {
    code: 'p01', topicId: 'por_texto', topic: 'Primeira pessoa e relato pessoal no artigo de opinião',
    prompt: 'Releia o trecho a seguir, retirado do artigo de opinião “Quem tem medo de Paulo Freire?”, de Dagmar Zibas.\n\n“Foi um privilégio frequentar, em 1982, o curso que Paulo Freire, recém-chegado do exílio, ministrava na pós-graduação da PUC-SP; e ousado foi me candidatar à função de secretária quando o mestre comentou, em sala de aula, que procurava pessoa que o ajudasse a administrar sua correspondência.\n\nComo aluna, compreendi o valor de uma abordagem que foca o educando em sua relação dialógica com o educador e como sujeito de sua aprendizagem [...].\n\nAdicionalmente, como secretária de Paulo Freire por cinco anos, experimentei um sentimento de perplexidade por lidar mensalmente com centenas de cartas [...]. Por exemplo, me surpreendia como uma figura de tal status podia se relacionar com tanta simplicidade e empatia com qualquer pessoa que dela se acercasse.”',
    items: [[
      'O texto acima está escrito em primeira pessoa do singular, característica linguística não usual em artigos de opinião. Explique qual intenção comunicativa da autora justificaria essa escolha.',
      'A autora usa o relato pessoal como estratégia argumentativa. Ao contar que foi aluna e, por cinco anos, secretária de Paulo Freire, ela mostra que conviveu com ele e fala do que viu. A primeira pessoa evidencia essa proximidade e, com isso, reforça a autoridade dela para defender o educador.',
      ['Identifica o relato pessoal como estratégia.', 'Destaca a proximidade da autora com Paulo Freire.', 'Conclui que isso lhe dá autoridade ou credibilidade.'],
    ]],
    note: ABREVIADO,
  },
  {
    code: 'p02', topicId: 'por_sintaxe', topic: 'Conjunção “como” com valor de causa',
    prompt: 'Leia o seguinte período do artigo “Quem tem medo de Paulo Freire?”, de Dagmar Zibas:\n\n“Como aquela instituição financiava reformas educacionais aqui e em diversos países, ficou clara a vinculação entre os projetos governamentais daquele período e o poder econômico da instituição financeira.”',
    items: [[
      'Ao articular as duas orações do período acima, a conjunção “como” estabeleceu qual relação semântica? Justifique sua resposta, reescrevendo o trecho e substituindo a conjunção por outra de valor semântico semelhante.',
      'Relação de causa: o financiamento das reformas é o motivo de a vinculação ter ficado clara. Reescrita: “Uma vez que aquela instituição financiava reformas educacionais aqui e em diversos países, ficou clara a vinculação entre os projetos governamentais daquele período e o poder econômico da instituição financeira.”',
      ['Relação de causa.', 'Reescreve com conjunção causal: uma vez que, já que, visto que, porque.'],
    ]],
  },
  {
    code: 'p03', topicId: 'por_red_argumentacao', topic: 'Argumento de autoridade em um tuíte',
    prompt: '[Tuíte de 28 de setembro de 2021. O texto diz que as crianças da escola construtivista em que a pessoa trabalha estão reivindicando o aumento do recreio e pede: “reparem no Paulo Freire saindo do túmulo e aderindo ao movimento”. As fotos mostram cartazes feitos à mão pelas crianças. Em um está escrito “aumento do recreio”; em outro, “aumenta recreio”, com um sol; no terceiro, uma figura junto a um túmulo segura uma placa com o mesmo pedido.]\n\nApós análise do tuíte, responda:',
    items: [
      ['Ao desenharem Paulo Freire no túmulo, protestando para o aumento do tempo de recreio, de qual estratégia argumentativa as crianças que fizeram o protesto lançaram mão?', 'Do argumento de autoridade. Elas põem do seu lado um educador respeitado, para que o pedido ganhe o peso da opinião dele.', ['Argumento ou citação de autoridade.']],
      ['Desenvolva essa argumentação de forma discursiva, mantendo seus elementos principais: tese em defesa do aumento do tempo de recreio e uso de Paulo Freire na argumentação.', 'O tempo de recreio deve ser ampliado, porque brincar e conversar com os colegas também faz parte da formação das crianças. Paulo Freire defendia uma educação baseada no diálogo, na qual todos aprendem uns com os outros. É no recreio que os alunos combinam regras, resolvem conflitos e ouvem quem pensa diferente. Um intervalo maior, portanto, não rouba tempo da aprendizagem: dá a ela mais um espaço.', ['Tese em defesa de um recreio maior.', 'Usa Paulo Freire como apoio do argumento.', 'Texto argumentativo coerente e na norma-padrão.']],
    ],
    note: SEM_FIGURA,
  },
  {
    code: 'p04', topicId: 'por_sintaxe', topic: 'Transitividade: “ensinar” em Paulo Freire',
    prompt: 'Leia o trecho abaixo, retirado do primeiro capítulo do livro “Pedagogia da autonomia”, de Paulo Freire:\n\n“Quem ensina aprende ao ensinar e quem aprende ensina ao aprender. Quem ensina ensina alguma coisa a alguém. Por isso é que, do ponto de vista gramatical, o verbo ensinar é um verbo transitivo-relativo. [...] mas também do ponto de vista da radicalidade metafísica em que me coloco [...], ensinar é algo mais que um verbo transitivo-relativo. Ensinar inexiste sem aprender e vice-versa [...].”\n\nA “Nova gramática do português contemporâneo”, de Celso Cunha e Lindley Cintra, apresenta definições para a transitividade dos verbos, resumidas a seguir:\n\n• Verbos intransitivos: a ação está integralmente contida na forma verbal e não vai além do verbo. Exemplo: “Sobe a névoa… A sombra desce…”\n\n• Verbos transitivos: exigem termos que completem o significado. Podem ser diretos (complemento sem preposição), indiretos (com preposição) ou diretos e indiretos (os dois complementos). Exemplo: “Ele não me agradece, nem eu lhe dou tempo.”\n\n• Verbos reflexivos: a ação praticada pelo sujeito ocorre no próprio sujeito, que é ao mesmo tempo agente e paciente. Exemplo: “Ela se olhou no espelho.”',
    items: [[
      'Sabendo que essas classificações verbais não são definitivas, “já que é o uso na sentença que explicita a decisão tomada pelo falante” (CASTILHO, 2010, p. 263) e considerando a argumentação desenvolvida por Paulo Freire acerca das relações entre ensinar e aprender, explique qual das definições gramaticais elencadas acima melhor expressaria o pensamento do educador sobre o verbo “ensinar”.',
      'A de verbo reflexivo. Para Paulo Freire, “quem ensina aprende ao ensinar”: a ação não vai só do professor para o aluno, ela volta para quem a pratica. O sujeito de “ensinar” é, ao mesmo tempo, agente, porque ensina, e paciente, porque aprende enquanto ensina. É essa a definição do verbo reflexivo, embora, na gramática, “ensinar” seja transitivo direto e indireto.',
      ['Verbo reflexivo.', 'Justifica: a ação volta ao sujeito, que aprende ao ensinar.'],
    ]],
    note: 'O trecho do livro foi abreviado e as definições da gramática foram resumidas.',
  },
  {
    code: 'p05', topicId: 'por_red_argumentacao', topic: 'Tese e argumento: educação transformadora',
    prompt: 'Texto: resumo da reportagem “Paulo Freire, o patrono da educação, duas vezes perseguido pelo autoritarismo”, de Afonso Benites (El País, 2021).\n\nNa década de 1960, Paulo Freire aplicou um método de alfabetização de adultos que partia da realidade de cada pessoa e formava cidadãos críticos: em 40 horas, alfabetizou 300 pessoas. A ditadura militar o prendeu por 70 dias, e ele viveu 16 anos no exílio. É o terceiro pensador mais citado do mundo em universidades da área de humanas e, desde 2012, Patrono da Educação Brasileira. A reportagem afirma que, por sua influência, ele voltou a ser perseguido.\n\n[Tirinha do Armandinho, em três quadros. Um adulto afirma: “O conhecimento liberta!”. O menino pergunta: “Mas por que tem gente contra a educação?”. O adulto responde: “Porque o conhecimento liberta...”.]',
    items: [[
      'Tendo em vista os textos lidos ao longo da prova, desenvolva uma TESE e um ARGUMENTO que a fundamente sobre o seguinte tema: “A educação como instrumento transformador da sociedade”.',
      'Tese: a educação transforma a sociedade quando ensina a pensar criticamente, e não apenas a repetir conteúdos.\n\nArgumento: quem entende a própria realidade consegue questioná-la e agir sobre ela. Foi o que propôs Paulo Freire ao alfabetizar adultos a partir da vida de cada um: junto com a leitura, eles ganhavam condições de votar, cobrar direitos e participar das decisões do lugar em que viviam. A perseguição que o educador sofreu durante a ditadura confirma esse poder, pois quem quer manter a sociedade como está teme cidadãos capazes de contestá-la.',
      ['Tese clara sobre o tema.', 'Argumento que sustenta a tese, sem só repeti-la.', 'Enquadramento no tema e domínio da norma-padrão.'],
    ]],
    note: 'A reportagem foi resumida. ' + SEM_FIGURA,
  },
  {
    code: 'b01', topicId: 'bio_evolucao', topic: 'Hardy-Weinberg, seleção e deriva genética',
    prompt: 'O equilíbrio de Hardy-Weinberg é um princípio que atesta que a variação genética em uma população permanece constante de uma geração a outra na ausência de fatores que geram perturbações.',
    items: [
      ['Explique como a seleção natural pode interferir no equilíbrio de Hardy-Weinberg.', 'O equilíbrio exige que todos os genótipos tenham a mesma chance de sobreviver e deixar descendentes. Na seleção natural isso não ocorre: indivíduos com certos alelos se reproduzem mais que os outros. Os alelos vantajosos ficam mais frequentes a cada geração, os desvantajosos ficam mais raros, e as frequências deixam de ser constantes.', ['Alelos influenciam o sucesso reprodutivo.', 'As frequências alélicas mudam entre as gerações.']],
      ['A fragmentação florestal promove a redução do tamanho das populações, nas quais a deriva genética tem mais chances de acontecer, em função do efeito gargalo ou do efeito do fundador. Explique como esses efeitos estão relacionados com a deriva genética.', 'Deriva genética é a mudança das frequências dos alelos por acaso, mais intensa em populações pequenas. No efeito gargalo, a população é reduzida bruscamente, e os poucos sobreviventes, escolhidos pelo acaso, têm só parte dos alelos da original. No efeito do fundador, poucos indivíduos formam uma população nova em outro local e levam uma amostra pequena da variação genética. Nos dois casos, alelos podem se perder ou se fixar sem que isso represente vantagem.', ['Deriva: mudança ao acaso das frequências alélicas.', 'Gargalo: redução brusca, com poucos sobreviventes e menos variação.', 'Fundador: poucos indivíduos iniciam nova população com parte da variação.']],
    ],
  },
  {
    code: 'b02', topicId: 'bio_ecologia', topic: 'Capacidade de suporte e corte e queima',
    prompt: '“A demanda global por carne está aumentando devido ao crescimento populacional e econômico. De acordo com o relatório alemão ‘Fleischatlas 2021’ (‘Atlas da carne 2021’), em 1960, havia 3 bilhões de pessoas na Terra e o consumo de carne era de cerca de 70 milhões de toneladas, com uma média global de 23 kg por pessoa por ano. Já em 2018, com uma população de 7,6 bilhões, o consumo de carne foi cerca de 350 milhões de toneladas, com a média global aumentando para 46 kg por pessoa por ano. Um problema central apresentado no relatório é a imensa necessidade de terras para a produção de carne, onde 71% da terra arável global é usada para produção de ração animal. [...]”\n\nO trecho acima foi adaptado de uma reportagem do jornal alemão Deutsche Welle (DW) de 06 de janeiro de 2021, e ilustra a enorme pressão que a demanda global por carne exerce no desmatamento da vegetação nativa dos diferentes biomas brasileiros.',
    items: [
      ['Como visto, o ritmo de crescimento da população humana é impressionante, e continua aumentando. Mas qualquer ambiente – incluindo o planeta como um todo – determina um limite de crescimento relacionado à utilização dos recursos naturais. Qual é o termo biológico que expressa esse limite de crescimento? Descreva-o relacionando com a sustentabilidade do planeta.', 'Capacidade de suporte, ou carga biótica máxima: o número máximo de indivíduos de uma espécie que o ambiente sustenta sem se degradar. O planeta só é sustentável se os recursos forem usados em um ritmo que permita sua renovação, para que continuem disponíveis às próximas gerações. Acima desse limite, o ambiente se degrada, e a própria capacidade de suporte diminui.', ['Capacidade de suporte ou carga biótica máxima.', 'Número máximo sustentado sem degradar o ambiente.', 'Relaciona com recursos para as gerações futuras.']],
      ['No Brasil, o principal modo de destruição florestal para abertura de novas terras aráveis é o processo de “corte e queima”, no qual as madeiras úteis são retiradas e posteriormente a área é incendiada. Explique como esse processo impacta negativamente a biota e a estrutura do solo.', 'Biota: o corte e o fogo matam plantas, animais e microrganismos, inclusive os decompositores. Sem folhas e galhos caindo e sem quem os decomponha, o húmus deixa de ser reposto, e o solo perde fertilidade. Estrutura do solo: sem copas e raízes, a chuva atinge o solo diretamente, arrasta a terra (erosão) e leva os sais minerais para camadas profundas (lixiviação). A terra carregada se acumula nos rios e causa assoreamento.', ['Biota: morte de seres vivos e perda de decompositores e de húmus.', 'Solo: erosão, lixiviação ou assoreamento dos rios.']],
    ],
    note: ABREVIADO,
  },
  {
    code: 'b03', topicId: 'bio_fisio_animal', topic: 'Da fecundação à nidação',
    prompt: 'Uma paciente foi na ginecologista dizendo que estava com a sua menstruação atrasada e que achava que estava grávida. Com base neste relato, a médica pediu exames de gravidez. Ao mesmo tempo, a paciente pediu que a médica a explicasse sobre o que estaria acontecendo em seu organismo caso ela estivesse grávida. Diante do pedido, a médica lhe mostrou a imagem abaixo, a qual você também deve se basear.\n\n[A: óvulo com espermatozoides, na parte da tuba uterina próxima ao ovário. B: célula já dividida, mais adiante na tuba. C: dois embriões com aspecto de esfera de muitas células, no trecho da tuba mais próximo do útero. D: embrião com cavidade interna, preso à parede do útero.]',
    figures: [['b03', 'Tuba uterina, ovário e parte do útero em corte, com o embrião em etapas sucessivas indicadas pelas letras A, B, C e D, descritas no enunciado.']],
    items: [
      ['Indique o processo biológico apontado pela letra A e identifique o local e em qual semana do desenvolvimento embrionário este processo está ocorrendo.', 'Fecundação, com a formação do zigoto, na tuba uterina (na ampola, porção próxima ao ovário), na primeira semana do desenvolvimento.', ['Fecundação ou formação do zigoto.', 'Tuba uterina.', 'Primeira semana.']],
      ['As letras B e C identificam fases sequências do desenvolvimento embrionário humano. Quais são essas fases, respectivamente?', 'B: segmentação ou clivagem, com as primeiras divisões do zigoto. C: mórula, esfera maciça de células, com cerca de 12 a 18 delas.', ['B: segmentação ou clivagem.', 'C: mórula.']],
      ['Considerando a fase indicada pela letra D, informe o nome pelo qual o embrião é chamado nesta etapa e explique o processo que está acontecendo.', 'O embrião é chamado de blastocisto. Está ocorrendo a nidação, ou implantação: ele se fixa no endométrio, a mucosa do útero, e penetra nela. A partir daí, passa a receber nutrientes da mãe e começa a formar a placenta.', ['Blastocisto.', 'Nidação ou implantação no endométrio.']],
    ],
  },
  {
    code: 'b04', topicId: 'bio_ecologia', topic: 'Fluxo de energia e queimadas no Pantanal',
    prompt: 'O funcionamento dos ecossistemas (por exemplo, uma floresta ou uma lagoa) é mantido pela entrada de energia, a partir da produção primária, que é transferida para os níveis tróficos superiores pela interação dos organismos. O fluxo de energia dentro dos ecossistemas é geralmente representado por pirâmides tróficas, pois nele ocorre perda de energia da base para o topo da cadeia.',
    items: [
      ['Cite 3 (três) processos responsáveis pela perda de energia ao longo da cadeia trófica.', '1) Respiração celular, que consome matéria orgânica para manter o organismo. 2) Liberação de calor para o ambiente. 3) Excreção e eliminação de fezes, cuja energia não vai para o nível seguinte.', ['Respiração.', 'Produção de calor.', 'Excreção ou eliminação de restos.']],
      ['Os frequentes e intensos incêndios florestais no Pantanal Mato-Grossense afetam o fluxo de energia nesse ecossistema. Apresente 2 (dois) impactos das queimadas para o fluxo de energia pela cadeia trófica do Pantanal.', '1) O fogo destrói as plantas, que são os produtores. Com menos fotossíntese, menos energia entra no ecossistema. 2) Sem alimento suficiente, os herbívoros diminuem e, em seguida, os carnívoros que dependem deles: a energia disponível para os consumidores cai em todos os níveis.', ['Menor produção primária, portanto menor entrada de energia.', 'Menos energia disponível para os consumidores.']],
    ],
  },
  {
    code: 'b05', topicId: 'bio_ecologia', topic: 'Controle biológico e resistência a pesticidas',
    prompt: '“O Apocalipse dos Insetos chegou! O que isso significa para o resto da vida na Terra?”\n\nNo início de 2019, a comunidade científica mundial ficou estarrecida com a publicação de um estudo cujos resultados apontaram uma grande perda da diversidade de insetos em vários países do mundo. Na Holanda, por exemplo, foi registrada uma queda de 76% no número de insetos voadores, entre 1989 e 2016. Esse declínio da entomofauna ficou conhecido como o “Apocalipse dos Insetos”. Pesquisadores estimam que 40% dos insetos do mundo todo estão ameaçados de extinção e atribuem este declínio de insetos a várias ações humanas como práticas agrícolas, poluição química, luminosa e sonora, introdução de espécies invasivas, nitrificação, uso de pesticidas, deflorestamento e urbanização. Essa enorme perda de insetos pode impactar diretamente a humanidade nas próximas décadas, como por exemplo na redução de alimentos devido à ausência de insetos polinizadores.',
    items: [
      ['Dentre as alternativas ao uso de pesticidas, o combate ou controle biológico é uma das mais promissoras. Em que consiste essa estratégia?', 'Consiste em usar inimigos naturais da praga, como predadores, parasitas ou microrganismos que a adoecem, para reduzir sua população. Um exemplo é a vespa que põe ovos na lagarta da cana-de-açúcar. O método tende a poupar insetos úteis, como os polinizadores, e não deixa resíduo tóxico.', ['Uso de inimigos naturais: predadores, parasitas ou patógenos.', 'Objetivo: reduzir a população da praga.']],
      ['Um dos grandes problemas no uso de pesticidas é que rapidamente eles se tornam ineficientes para controlar os insetos pragas de um determinado cultivo. Por que isso acontece?', 'Por seleção natural. Na população já existem alguns insetos com alelos que os tornam resistentes. O pesticida mata os sensíveis, e os resistentes sobrevivem, reproduzem-se e passam esses alelos aos descendentes. Em poucas gerações, a maior parte da população é resistente. O produto não cria a resistência: ele seleciona quem já a tinha.', ['Já havia indivíduos resistentes.', 'O pesticida seleciona os resistentes, que se reproduzem.', 'A população passa a ser formada sobretudo por resistentes.']],
    ],
  },
  {
    code: 'f01', topicId: 'fis_eletromagnetismo', topic: 'Força magnética sustenta um peso',
    prompt: 'O desenho representa uma parte de um circuito elétrico composto por alguns elementos e um fio condutor não flexível na posição horizontal (direção y) de comprimento L que é capaz de se movimentar ao longo de hastes que se encontram na posição vertical (direção z). Dependendo da intensidade e sentido da corrente I constante que atravessa o fio, um objeto de peso P pendurado pode ficar em repouso ou então se movimentar para cima ou para baixo ao longo das hastes. Existe um campo magnético B em toda região por onde o fio pode se deslocar e tem direção x e sentido negativo de acordo com o sistema de eixos abaixo.\n\nConsidere o seguinte sistema de eixos: o eixo z está no plano da folha e apontando para cima, o eixo y está no plano da folha e apontando para a direita e o eixo x está saindo da folha e apontando para quem lê.\n\nResponda:',
    figures: [['f01', 'Fio horizontal de comprimento L apoiado em duas hastes verticais, com um objeto de peso P pendurado no meio. O campo magnético entra na folha.']],
    items: [
      ['Qual o sentido convencional da corrente capaz de manter em repouso o objeto de peso P?', 'Para a direita, no sentido positivo de y. A força magnética precisa apontar para cima para equilibrar o peso. Pela regra da mão, com o campo entrando na folha, só a corrente para a direita produz força para cima.', ['A força magnética deve ser para cima.', 'Corrente no sentido positivo de y (para a direita).']],
      ['Qual a intensidade da corrente I para manter o equilíbrio estático do objeto de peso P?', 'O fio é perpendicular ao campo, portanto F = B·I·L. No equilíbrio, B·I·L = P, e I = P/(B·L).', ['F = BIL = P.', 'I = P/(BL).']],
      ['Se o objeto de peso P move-se para cima com velocidade constante de módulo v, qual deve ser a potência fornecida ao circuito? Dê sua resposta em função de B, I, L e v.', 'Com velocidade constante, a força magnética continua igual ao peso, F = B·I·L. A potência é o trabalho por unidade de tempo: Pot = F·v = B·I·L·v.', ['Potência = força × velocidade.', 'Pot = BILv.']],
    ],
    note: 'O item c considera só a potência necessária para erguer o peso, sem o aquecimento dos fios.',
  },
  {
    code: 'f02', topicId: 'fis_eletrostatica', topic: 'Três cargas em uma semicircunferência',
    prompt: 'Três cargas Q₁, Q₂ e Q₃, positivas e de mesma intensidade Q, estão dispostas em uma semicircunferência de raio R como mostra a figura. Use o sistema de eixos como referência para determinar o que se pede.\n\n[Com o centro da semicircunferência na origem, Q₁ está em y = −R, Q₃ em y = +R e Q₂ no topo, em z = +R.]',
    figures: [['f02', 'Semicircunferência de raio R acima do eixo y. Q₁ fica na extremidade esquerda, Q₂ no topo, sobre o eixo z, e Q₃ na extremidade direita.']],
    items: [
      ['Qual o módulo do campo elétrico no centro da semicircunferência?', 'Os campos de Q₁ e Q₃ têm o mesmo módulo e sentidos opostos, e se anulam. Resta o de Q₂: E = k·Q/R², na direção z, para baixo (sentido negativo de z).', ['Campos de Q₁ e Q₃ se cancelam.', 'E = kQ/R².']],
      ['Determine qual a intensidade e sentido da força resultante em Q₂ devido às outras cargas.', 'A distância de Q₂ a cada uma das outras é d = R√2. Cada força vale k·Q²/d² = k·Q²/(2R²), de repulsão, e forma 45° com o eixo z. As componentes horizontais se cancelam e as verticais se somam: F = 2 × k·Q²/(2R²) × cos 45° = √2·k·Q²/(2R²), no sentido positivo de z.', ['Distância R√2.', 'Componentes horizontais se cancelam.', 'F = √2·kQ²/(2R²), no sentido positivo de z.']],
    ],
  },
  {
    code: 'f03', topicId: 'fis_eletromagnetismo', topic: 'Campo magnético de uma espira',
    prompt: 'O circuito mostra uma pilha com uma diferença de potencial igual a V, um resistor R e uma espira circular de raio L formando um circuito em série. A pilha e a resistência estão no plano da folha e o plano da espira está no plano perpendicular à folha.\n\nConsidere o sistema de eixos coordenados em que o eixo z está no plano da folha e apontando para cima, o eixo y está no plano da folha e apontando para a direita e o eixo x está saindo da folha e apontando para quem lê.\n\n[A espira está deitada, vista em perspectiva. Na parte de trás, a mais distante de quem lê, a corrente vai da esquerda para a direita.]',
    figures: [
      ['f03a', 'Pilha de tensão V em série com o resistor R e a espira de raio L. A corrente I sai do polo positivo e entra na espira pela parte de trás.'],
      ['f03c', 'Espira deitada, com corrente para a direita na parte de trás. À esquerda, a carga Q se move na direção y com velocidade v, no plano da espira.'],
    ],
    items: [
      ['Copie a espira para o quadro de respostas e, usando linhas orientadas, represente, de forma aproximada, o campo magnético em torno da espira.', 'O desenho deve trazer linhas fechadas que atravessam o interior da espira de cima para baixo, contornam o fio por fora e voltam a subir do lado externo. Perto do fio, as linhas são quase círculos; no centro, uma linha reta vertical. Regra da mão direita: com os dedos no sentido da corrente, o polegar aponta para baixo.', ['Linhas fechadas em volta do fio.', 'Para baixo no interior da espira e para cima no exterior.']],
      ['Qual o módulo do campo magnético no centro da espira?', 'No centro da espira de raio L, B = μ₀·I/(2L). Como I = V/R, B = μ₀·V/(2·L·R), no sentido negativo de z.', ['B = μ₀I/(2L).', 'I = V/R.', 'B = μ₀V/(2LR).']],
      ['Se uma partícula de carga Q positiva entrar na região do campo magnético paralelamente ao plano da espira com velocidade v no sentido da esquerda para a direita, em qual direção a partícula será defletida na parte externa da espira?', 'Na direção x, no sentido positivo: para fora da folha, em direção a quem lê. Do lado de fora da espira, o campo aponta para cima (+z). Com a velocidade em +y e a carga positiva, a regra da mão direita dá força em +x.', ['Fora da espira, o campo aponta para +z.', 'Força na direção x, sentido positivo (saindo da folha).']],
    ],
  },
  {
    code: 'f04', topicId: 'fis_circuitos', topic: 'Aquecedor em 110 V e conta de energia',
    prompt: 'Todos os aparelhos elétricos transformam energia elétrica em outras formas de energia. O consumo elétrico de um aparelho é a energia elétrica total que se transforma em outros tipos de energia. Considere um aparelho aquecedor de água equipado com um resistor fabricado para operar em 220 V e que nestas condições apresenta uma potência elétrica de 2200 W.',
    items: [
      ['Se o aparelho for ligado em 110 V, sabendo que o aumento da temperatura da água é proporcional à potência elétrica dissipada no resistor, que valor deveria ter o resistor para que ele aqueça a água da mesma maneira que faria quando ligado em 220 V?', 'A potência deve continuar em 2200 W. De P = V²/R, R = V²/P = 110²/2200 = 5,5 Ω. É um quarto da resistência original, de 220²/2200 = 22 Ω, porque a tensão caiu à metade.', ['Mantém P = 2200 W.', 'Usa P = V²/R.', 'R = 5,5 Ω.']],
      ['Estime, em kWh, o consumo mensal de energia elétrica deste aparelho, operando em 220 V, se ele ficar ligado durante 15 minutos por dia. Considerando que cada kWh custa 1,10 Reais, qual seria a despesa mensal? Considere um mês composto de 30 dias.', 'Tempo: 15 min × 30 = 450 min = 7,5 h. Consumo: 2,2 kW × 7,5 h = 16,5 kWh. Despesa: 16,5 × 1,10 = R$ 18,15.', ['7,5 h por mês.', '16,5 kWh.', 'R$ 18,15.']],
    ],
  },
  {
    code: 'f05', topicId: 'fis_fisica_moderna', topic: 'Modelo de Bohr: energias do hidrogênio',
    prompt: 'No início do século XX Niels Bohr, trabalhando no laboratório de E. Rutherford, propôs um modelo atômico que admitia que o elétron, no átomo de hidrogênio, deslocava-se em uma órbita circular sob a influência da interação coulombiana com o núcleo positivo, em acordo com a mecânica clássica. Nesse modelo é possível obter uma estabilidade mecânica, mas o átomo seria eletricamente instável, pois o elétron estaria acelerado e, consequentemente, irradiaria energia eletromagnética colapsando o átomo. Para resolver esse problema, Niels Bohr postulou que o elétron poderia deslocar-se em certas órbitas, sem irradiar. Estas órbitas foram denominadas de estados estacionários. Nesse modelo, o estado fundamental é uma órbita circular que tem distância média entre o elétron e o núcleo de aproximadamente 5,0 × 10⁻¹¹ m.\n\nUse se necessário: k = 9,0 × 10⁹ N·m²/C²; carga do elétron e = −1,6 × 10⁻¹⁹ C; massa do elétron m = 9,1 × 10⁻³¹ kg.',
    items: [
      ['Determine o valor da energia potencial eletrostática do conjunto próton-elétron.', 'U = k·q₁·q₂/d = 9,0 × 10⁹ × (1,6 × 10⁻¹⁹) × (−1,6 × 10⁻¹⁹)/(5,0 × 10⁻¹¹) ≈ −4,6 × 10⁻¹⁸ J. O sinal negativo indica que as cargas se atraem.', ['Usa U = kq₁q₂/d, com o sinal das cargas.', 'U ≈ −4,6 × 10⁻¹⁸ J.']],
      ['Neste modelo, a estimativa da velocidade escalar tangencial do elétron para uma órbita circular no estado fundamental é de aproximadamente vₑ = 2,0 × 10⁶ m/s. Qual a energia total do sistema próton-elétron?', 'Energia cinética: K = m·v²/2 = 9,1 × 10⁻³¹ × (2,0 × 10⁶)²/2 ≈ 1,8 × 10⁻¹⁸ J. Total: E = U + K = −4,6 × 10⁻¹⁸ + 1,8 × 10⁻¹⁸ = −2,8 × 10⁻¹⁸ J. O valor negativo mostra que o elétron está preso ao núcleo.', ['K ≈ 1,8 × 10⁻¹⁸ J.', 'Soma cinética e potencial.', 'E ≈ −2,8 × 10⁻¹⁸ J.']],
      ['No modelo de Bohr, as possíveis energias para o elétron do átomo de hidrogênio podem ser calculadas por meio da expressão Eₙ = −E/n², onde Eₙ representa a energia relativa a cada nível, E é uma constante e n é qualquer número inteiro positivo. Neste modelo, obtenha a energia de ionização para o elétron de um átomo de hidrogênio que está no nível fundamental.', 'No nível fundamental, n = 1 e E₁ = −2,8 × 10⁻¹⁸ J, do item anterior. Ionizar é levar o elétron a n → ∞, onde a energia é zero: 0 − (−2,8 × 10⁻¹⁸) = 2,8 × 10⁻¹⁸ J.', ['Usa n = 1 e o estado final com energia zero.', 'Energia de ionização ≈ 2,8 × 10⁻¹⁸ J.']],
    ],
    note: 'Os dados da prova são arredondados; por isso, o resultado passa do valor medido, de cerca de 2,2 × 10⁻¹⁸ J (13,6 eV).',
  },
  {
    code: 'q01', topicId: 'qui_organica_fundamentos', topic: 'Isômeros geométricos de C₄H₈',
    prompt: 'Hidrocarbonetos com a fórmula C₄H₈ são compostos que servem para inúmeras reações orgânicas.',
    items: [[
      'Desenhe os hidrocarbonetos com essa fórmula que possuem a isomeria geométrica (cis/trans).',
      'São os dois isômeros do but-2-eno, CH₃–CH=CH–CH₃. No cis-but-2-eno, os dois grupos CH₃ ficam do mesmo lado da dupla; no trans-but-2-eno, em lados opostos. Os outros isômeros não servem: no but-1-eno e no metilpropeno, um dos carbonos da dupla tem dois ligantes iguais, assim como há carbonos com ligantes iguais no metilciclopropano e no ciclobutano.',
      ['But-2-eno, CH₃CH=CHCH₃.', 'cis: CH₃ do mesmo lado da dupla.', 'trans: CH₃ em lados opostos.'],
    ]],
  },
  {
    code: 'q02', topicId: 'qui_organica_reacoes', topic: 'Saponificação',
    prompt: 'Logo no início da pandemia da COVID-19, foi reconhecida a importância da higiene pessoal para reduzir a transmissão do vírus. No departamento da química da UFJF foi organizada uma equipe de voluntários para a preparação de sabão líquido e sabonete, utilizando o processo de saponificação, que é o processo empregado para a produção de sabão a partir de óleo e gordura usados. Sobre o processo de saponificação, responda:',
    items: [
      ['A que classe de substâncias pertencem óleos e gorduras?', 'São lipídios, mais precisamente triglicerídeos (triacilgliceróis): ésteres formados por glicerol e três ácidos graxos.', ['Ésteres, lipídios ou triglicerídeos.']],
      ['Além da água, que outro reagente é necessário na reação de saponificação?', 'Uma base forte, como hidróxido de sódio (NaOH), que forma sabão sólido, ou hidróxido de potássio (KOH), que forma sabão mais mole ou líquido.', ['Base forte, como NaOH ou KOH.']],
      ['Quais são os nomes químicos dos dois produtos obtidos na produção de sabões?', 'Sal de ácido graxo (carboxilato de sódio ou de potássio), que é o sabão, e glicerol (glicerina, propano-1,2,3-triol).', ['Sal de ácido carboxílico de cadeia longa (sabão).', 'Glicerol ou glicerina.']],
    ],
  },
  {
    code: 'q03', topicId: 'qui_organica_reacoes', topic: 'Adição de HBr ao propeno',
    prompt: 'Alcenos são reagentes iniciais para inúmeras reações químicas e processos industriais. Quando propileno (propeno) reage com HBr, se obtêm 2 (dois) produtos, um majoritário e um minoritário.',
    items: [
      ['Que tipo de reação está sendo descrita?', 'Adição eletrofílica à dupla ligação, chamada, neste caso, de hidro-halogenação ou hidrobromação.', ['Adição (eletrofílica), hidro-halogenação ou hidrobromação.']],
      ['Desenhe as fórmulas estruturais destes dois produtos e indique qual deles é o majoritário.', 'Majoritário: 2-bromopropano, CH₃–CHBr–CH₃. Minoritário: 1-bromopropano, CH₃–CH₂–CH₂Br. Pela regra de Markovnikov, o H se liga ao carbono da dupla com mais hidrogênios. Assim se forma o carbocátion secundário, mais estável que o primário, e o Br⁻ se liga a ele.', ['CH₃CHBrCH₃, majoritário.', 'CH₃CH₂CH₂Br, minoritário.']],
    ],
  },
  {
    code: 'q04', topicId: 'qui_cinetica', topic: 'Escurecimento da batata: enzima e oxigênio',
    prompt: 'Alguns alimentos como tubérculos, frutas e legumes, depois de cortados sofrem escurecimento devido a ação enzimática oxidativa da polifenoloxidase (PFO) em presença de oxigênio molecular nos compostos fenólicos naturais desses alimentos formando quinonas. A coloração escura é formada pela polimerização das quinonas em melaninas, conforme o esquema a seguir.\n\n[Fenol com um grupo R na posição 4 → (PFO, O₂) → 1,2-difenol → (PFO, ½ O₂) → 1,2-quinona + H₂O → melanina, polímero de cor escura.]',
    figures: [['q04', 'Esquema com as estruturas do fenol, do 1,2-difenol e da 1,2-quinona e as duas etapas com PFO e oxigênio, até a melanina.']],
    items: [
      ['Na equação apresentada, a função da enzima polifenoloxidase (PFO) é?', 'Catalisar a reação: ela diminui a energia de ativação e acelera a oxidação dos fenóis, sem ser consumida.', ['Catalisador.']],
      ['Considere um experimento no qual uma batata descascada é cortada em duas partes iguais. Uma parte é colocada em um copo com água a 20 °C ([O₂] = 3,16 × 10⁻³ % v/v), e a outra parte em um prato exposto ao ar atmosférico ([O₂] = 20,95 % v/v). Em qual das situações haverá o maior e mais rápido escurecimento da batata? Justifique.', 'Na parte exposta ao ar. O oxigênio é reagente das duas etapas, e sua concentração no ar é milhares de vezes maior que na água. Com mais O₂, há mais colisões efetivas por unidade de tempo, a reação é mais rápida e se forma mais melanina.', ['Parte exposta ao ar.', 'Maior concentração de O₂, reagente da oxidação.']],
      ['Em qual posição do fenol houve a adição de oxigênio?', 'Na posição orto, isto é, no carbono 2, vizinho ao carbono que tem o grupo OH.', ['Posição orto ou posição 2.']],
    ],
  },
  {
    code: 'q05', topicId: 'qui_equilibrio', topic: 'CO₂ no sangue e acidose',
    prompt: 'Na respiração, os seres vivos inspiram o ar atmosférico e utilizam o gás oxigênio (O₂) nos processos metabólicos no interior das células e liberam o gás carbônico (CO₂) pela expiração. Esse processo de transporte de gases influencia no equilíbrio químico do sangue. Quando uma pessoa respira em excesso, sofre de hiperventilação, porque há diminuição da quantidade de CO₂ no sangue; porém quando se tem a insuficiência respiratória há um aumento da quantidade de CO₂ na corrente sanguínea. A equação química que representa o equilíbrio de gás carbônico e água no sangue é:\n\nCO₂(g) + H₂O(l) ⇌ H⁺(aq) + HCO₃⁻(aq)',
    items: [
      ['Quando há um quadro de insuficiência respiratória o equilíbrio da equação anterior é deslocado para qual sentido?', 'Para a direita, no sentido dos produtos. A quantidade de CO₂ no sangue aumenta, e o equilíbrio se desloca para consumir parte do excesso.', ['Para a direita ou para os produtos.']],
      ['As disfunções respiratórias podem levar à variação do pH do sangue. Indique qual a disfunção causa acidose (diminuição do pH do sangue) justifique sua resposta.', 'A insuficiência respiratória. O CO₂ acumulado desloca o equilíbrio para a direita, a concentração de H⁺ aumenta e o pH diminui. Na hiperventilação ocorre o contrário: falta CO₂, a concentração de H⁺ diminui e o pH sobe (alcalose).', ['Insuficiência respiratória.', 'Mais CO₂ forma mais H⁺, e o pH diminui.']],
    ],
  },
];

export const y2021: Entrada[] = [
  {
    code: 'p01', topicId: 'por_red_argumentacao', topic: 'Tese sobre a cultura do cancelamento',
    prompt: 'O tema da prova é o do artigo “O ‘Tribunal da Internet’ e os efeitos da cultura do cancelamento”, de Thays Bertoncini da Silva e Erica Marie Viterito Honda (2020), que define essa cultura assim: “uma onda que incentiva pessoas a deixarem de apoiar determinadas personalidades ou empresas, públicas ou não, do meio artístico ou não, em razão de erro ou conduta reprovável”.\n\nSeu conhecimento de mundo e as informações trazidas nos textos da prova de Língua Portuguesa permitem que você se posicione acerca do tema cultura do cancelamento. O que você pensa sobre ele? Considera a atitude benéfica ou maléfica?',
    items: [[
      'Elabore uma tese sobre o tema.',
      'A cultura do cancelamento é maléfica, porque pune antes de ouvir: ao trocar o debate pelo boicote imediato, ela condena pessoas inteiras por um único erro e tira delas a chance de se explicar e de mudar.\n\nTambém seria válida a posição contrária, desde que defendida com clareza. Exemplo: o cancelamento é benéfico quando dá voz a grupos que a Justiça costuma ignorar e obriga empresas e famosos a responder por seus atos.',
      ['Posição clara: benéfica, maléfica ou com ressalva.', 'Frase afirmativa que possa ser defendida, com uma razão.', 'Trata da cultura do cancelamento.'],
    ]],
  },
  {
    code: 'p02', topicId: 'por_texto', topic: 'Consequências do cancelamento',
    prompt: 'Releia o seguinte excerto do artigo “O ‘Tribunal da Internet’ e os efeitos da cultura do cancelamento”, de Thays Bertoncini da Silva e Erica Marie Viterito Honda (2020):\n\n“[...] Na maioria das vezes, aliás, a cultura do cancelamento costuma ter efeitos imediatos, de modo que a onda de boicote tem início tão logo o erro ou conduta tidos como reprováveis são notados e expostos. Tal imediatismo, porém, traz à tona certa intolerância e muita polarização, demonstrando assim que a sanção antecede a defesa. Dessa forma, o ambiente virtual torna-se hostil, seletivo e, por vezes, injusto.\n\n[...] Por meio da onda de ataque aos perfis em redes sociais, os efeitos são sentidos em todos os aspectos: na vida pessoal de pessoas físicas que perdem trabalhos, contratos, patrocínios e até desenvolvem problemas psicoemocionais, bem como na atividade de empresas que deixam de realizar vendas, atender clientes etc.”',
    items: [[
      'Uma das estratégias argumentativas mais utilizadas é a apresentação de causa e consequência de determinado fato. Escreva com suas palavras uma das consequências da cultura do cancelamento apontada pelas autoras.',
      'Quem é cancelado pode ficar sem renda e adoecer: marcas e contratantes se afastam, e a pressão dos ataques abala a saúde mental da pessoa. Também poderiam ser citados o prejuízo das empresas, que vendem menos e perdem clientes, ou o clima das redes, que fica agressivo e injusto porque a punição vem antes da defesa.',
      ['Uma consequência presente no texto: perda de trabalho, abalo psicológico, prejuízo de empresas ou ambiente hostil e injusto.', 'Escrita com palavras próprias, sem copiar o trecho.'],
    ]],
    note: ABREVIADO,
  },
  {
    code: 'p03', topicId: 'por_red_estrutura_coesao', topic: 'Sentido de “em contrapartida”',
    prompt: 'Releia o seguinte excerto do artigo “O ‘Tribunal da Internet’ e os efeitos da cultura do cancelamento”, de Thays Bertoncini da Silva e Erica Marie Viterito Honda (2020):\n\n“Exemplo que demonstra a eficiência das normas sociais é a campanha de boicote à publicidade (#StopHateforProfit), iniciada no último dia 17. A ideia foi aderida por diversas empresas que manifestaram interesse em suspender seus anúncios em uma das maiores redes sociais da Internet, de modo a protestar contra ‘discurso de ódio’ e pressionar a empresa para adotar medidas satisfatórias e criar mecanismos eficientes de combate. Em contrapartida, outra gigante da tecnologia informou maiores medidas internas e externas para combater o racismo e aumentar a representatividade na empresa, reforçando as políticas já existentes contra o discurso do ódio.”',
    items: [[
      'Explique o uso da expressão “em contrapartida” no contexto do parágrafo em destaque.',
      'A expressão liga as duas partes do parágrafo por contraste. De um lado, está a rede social que precisou ser pressionada por um boicote para agir contra o discurso de ódio; de outro, uma empresa do mesmo setor que anunciou novas medidas contra o racismo. “Em contrapartida” põe as duas condutas lado a lado e apresenta a segunda como a outra face da situação, uma resposta ao mesmo problema.',
      ['Função de ligar as duas partes, com ideia de contraste ou compensação.', 'Identifica os dois lados: a rede boicotada e a outra empresa, que anunciou medidas.'],
    ]],
  },
  {
    code: 'p04', topicId: 'por_red_argumentacao', topic: 'Comentário argumentativo sobre um caso',
    prompt: 'Releia o seguinte excerto do artigo “O ‘Tribunal da Internet’ e os efeitos da cultura do cancelamento”, de Thays Bertoncini da Silva e Erica Marie Viterito Honda (2020):\n\n“Um dos exemplos recentes da cultura do cancelamento nas redes sociais ocorreu com uma digital influencer do mundo fitness que, durante a pandemia e o isolamento social, meses após ser diagnosticada e ‘se curar’ do coronavírus, reuniu alguns amigos em sua casa, fazendo publicações da ‘festinha’. A anfitriã foi imediatamente cancelada nas redes sociais, com a consequente perda de diversas parcerias e rescisão de contratos. E apesar do pedido de desculpas e reconhecimento do erro, o cancelamento se manteve, beirando o linchamento virtual e fazendo com que ela desativasse seu perfil em uma de suas redes sociais.”',
    items: [[
      'Comente o exemplo em destaque no parágrafo acima, de modo a deixar claro sua opinião e argumento sobre o cancelamento da digital influencer.',
      'A crítica à influenciadora foi justa, mas o cancelamento passou do limite. Ela errou: em plena pandemia, reuniu amigos e divulgou a festa para quem a seguia, o que incentivava um comportamento perigoso. É compreensível que marcas tenham desistido de associar seu nome ao dela. O problema é que os ataques continuaram depois do pedido de desculpas. Se reconhecer o erro não muda nada, a punição deixa de educar e vira só humilhação.',
      ['Opinião clara sobre o cancelamento da influenciadora.', 'Pelo menos um argumento ligado aos fatos do trecho.', 'Coerência e norma-padrão.'],
    ]],
  },
  {
    code: 'p05', topicId: 'por_texto', topic: 'Leitura de imagem: tema, crítica e recursos',
    prompt: '[Ilustração de Anthony Freda para o jornal The New York Times, em preto e branco, com poucos detalhes em cores. Uma pessoa de tranças e roupa escura é vista de frente. O logotipo colorido do Instagram cobre seu rosto inteiro. Seis flechas estão cravadas nela, a maioria no logotipo e uma no peito. Do centro da figura saem raios para todos os lados, como em um quadrinho.]',
    items: [[
      'Interprete a charge a seguir, explicitando tema, crítica, recursos gráficos.',
      'Tema: a cultura do cancelamento nas redes sociais. Crítica: na internet, a pessoa vira alvo de ataques vindos de todos os lados e deixa de ser vista como gente. Recursos gráficos: o logotipo do Instagram no lugar do rosto apaga a identidade dela, que passa a ser só um perfil; as flechas representam os ataques, e uma delas atinge o peito, sinal de que a dor é real; as cores concentradas no logotipo e nas flechas e os raios do fundo levam o olhar para o ponto atingido, como em um alvo.',
      ['Tema: cancelamento ou ataques virtuais.', 'Crítica: violência e desumanização nas redes.', 'Recursos: logotipo no lugar do rosto, flechas, contraste de cor ou raios do fundo.'],
    ]],
    note: SEM_FIGURA,
  },
  {
    code: 'b01', topicId: 'bio_ecologia', topic: 'Sucessão ecológica e climograma dos biomas',
    prompt: 'Um artigo científico publicado recentemente na prestigiada revista Science revelou um fato alarmante para a Amazônia brasileira: a degradação florestal supera o desmatamento em longo prazo. Utilizando dados de sensoriamento remoto de um período de 22 anos, os pesquisadores calcularam a extensão da degradação florestal em todo bioma da Amazônia brasileira, considerando quatro tipos de degradação florestal: exploração madeireira, incêndios no sub-bosque, bordas de florestas e isolamento dos fragmentos de florestas. [...] Concluíram que a degradação florestal é uma forma contínua e significativa de perturbação do ecossistema amazônico, e que focar a atenção somente no problema do desmatamento em si desvia a atenção dos governantes e ignora o enorme problema de degradação nos fragmentos florestais remanescentes.',
    figures: [['b01', 'Gráfico com a temperatura média anual, de −10 a 30 °C, no eixo horizontal e a precipitação, até mais de 400 cm por ano, no vertical. As áreas de A a I representam biomas. A área A ocupa o canto mais quente e chuvoso: acima de 23 °C e de 230 cm por ano.']],
    items: [
      ['Outros dois tipos de degradação na Floresta Amazônica brasileira são a mineração ilegal e a pastagem degradada. Considere o cenário onde uma área com esses dois tipos de degradação é abandonada pelo proprietário, e logo em seguida o processo de regeneração natural da vegetação é iniciado. Neste cenário, é correto afirmar que o local com histórico de mineração sofreria um processo de sucessão (X) e o local com pastagem degradada um processo de sucessão (Y). Descreva o que significam os termos X e Y e explique a diferença entre ambos.', 'X é a sucessão primária: a comunidade se instala em um substrato sem vida e sem solo formado. É o caso da mineração, que retira o solo com suas sementes, raízes e nutrientes. Y é a sucessão secundária: a comunidade se refaz onde já houve outra e onde o solo permanece, como na pastagem abandonada. A diferença está no ponto de partida. Na primária, organismos pioneiros, como liquens e musgos, precisam primeiro ajudar a formar o solo, e o processo é bem mais lento; na secundária, o solo já existe e a vegetação volta mais depressa.', ['X: primária, em local sem solo ou comunidade anterior.', 'Y: secundária, em local antes ocupado e com solo preservado.', 'Diferença: a secundária é mais rápida, porque parte de um solo já formado.']],
      ['O gráfico a seguir é denominado climográfico e mostra a distribuição dos biomas mundiais quanto às médias anuais de temperatura e precipitação (índice de chuvas). Qual letra representa o bioma da Floresta Amazônica brasileira? Explique.', 'Letra A. A Amazônia é uma floresta tropical úmida, com temperatura média alta o ano todo, em torno de 26 °C, e chuva abundante, em geral acima de 200 cm por ano. No gráfico, A é a área que reúne as maiores temperaturas e as maiores precipitações.', ['Letra A.', 'Temperatura alta, em torno de 25 °C ou mais.', 'Precipitação elevada.']],
    ],
    note: ABREVIADO,
  },
  {
    code: 'b02', topicId: 'bio_evolucao', topic: 'Estruturas homólogas e análogas',
    prompt: 'Observe atentamente as duas figuras.\n\n[Figura 1: ossos do membro anterior de humano, lagarto, ave e baleia. Figura 2: asa de borboleta e asa de águia, indicadas por setas.]\n\nAmbas as figuras colocam em destaque estruturas de diversos grupos animais. Seu agrupamento foi realizado tomando por base o campo da anatomia comparada.',
    figures: [['b02', 'À esquerda, figura 1, com os membros anteriores de humano, lagarto, ave e baleia e seus ossos. À direita, figura 2, com setas para a asa da borboleta e a asa da águia.']],
    items: [
      ['Analise a seguinte frase: “Levando em conta os conceitos da anatomia comparada, a figura 1 representa estruturas __________”. Escreva uma palavra para substituir o espaço em branco.', 'Homólogas.', ['Homólogas.']],
      ['Analise a seguinte frase: “Levando em conta os conceitos da anatomia comparada, a figura 2 representa estruturas __________”. Escreva uma palavra para substituir o espaço em branco.', 'Análogas.', ['Análogas.']],
      ['Compare as estruturas respondidas no item (a) com as estruturas respondidas no item (b), no que diz respeito às suas origens embrionárias e funções.', 'As estruturas homólogas têm a mesma origem embrionária, herdada de um ancestral comum, e podem ter funções iguais ou diferentes: o braço humano segura, a asa da ave voa e a nadadeira da baleia nada. As análogas têm a mesma função, mas origens embrionárias diferentes: as duas asas servem ao voo, só que a da águia é um membro com ossos e a da borboleta é uma expansão do revestimento do corpo. A homologia indica parentesco evolutivo; a analogia resulta de adaptação ao mesmo modo de vida (convergência).', ['Homólogas: mesma origem embrionária, função igual ou diferente.', 'Análogas: origem embrionária diferente, mesma função.']],
    ],
  },
  {
    code: 'b03', topicId: 'bio_evolucao', topic: 'Especiação e isolamento reprodutivo',
    prompt: 'A grande biodiversidade encontrada no planeta Terra é resultante de processos evolutivos de milhares de anos. Atualmente, teorias sobre especiação são testadas através da análise de características fósseis, genomas e populações naturais de plantas, animais e microrganismos. No entanto, compreender em tempo real todos esses aspectos é ainda desafiador para a ciência.\n\nCom base em seus conhecimentos sobre como ocorre a especiação responda ao que se pede:',
    items: [
      ['Cite o nome e descreva as duas formas de surgimento de novas espécies a partir de uma única população.', 'Especiação alopátrica: uma barreira geográfica, como um rio ou uma montanha, divide a população. Sem trocar genes, os grupos acumulam mutações diferentes, sofrem seleção e deriva próprias e, com o tempo, deixam de poder se cruzar. Especiação simpátrica: a separação ocorre na mesma área, sem barreira geográfica. Um grupo se isola reprodutivamente por outro motivo, como a poliploidia, comum em plantas, ou a preferência por alimento ou habitat diferente.', ['Nomeia as duas formas: alopátrica e simpátrica, ou anagênese e cladogênese.', 'Descreve a primeira: com barreira geográfica (alopátrica) ou mudança de um caráter na população ao longo do tempo (anagênese).', 'Descreve a segunda: na mesma área, sem barreira (simpátrica) ou ruptura da população em grupos que não trocam genes (cladogênese).']],
      ['Um dos fatores que contribuem para o surgimento de novas espécies é o isolamento reprodutivo entre indivíduos de uma população. Cite e descreva com exemplos os dois principais tipos de isolamento reprodutivo em relação ao momento da cópula/fertilização.', 'Pré-zigótico: impede o acasalamento ou a fecundação, isto é, o zigoto não se forma. Exemplos: épocas de reprodução diferentes, cantos ou rituais de corte que a outra espécie não reconhece, órgãos genitais incompatíveis. Pós-zigótico: a fecundação ocorre, mas o híbrido não se desenvolve, morre cedo ou é estéril. Exemplo: a mula, filha de jumento e égua, que em regra é estéril.', ['Pré-zigótico: antes da formação do zigoto, com exemplo.', 'Pós-zigótico: depois da fecundação, com híbrido inviável ou estéril, com exemplo.']],
    ],
    note: 'Depois dos recursos, a banca passou a aceitar também anagênese e cladogênese no item a.',
  },
  {
    code: 'b04', topicId: 'bio_genetica', topic: 'Probabilidade no cruzamento de heterozigotos',
    prompt: 'Na coloração da pelagem de uma espécie animal, que produz um filhote por gestação, a expressão do alelo dominante B condiciona pelagem preta. O alelo recessivo b condiciona pelagem branca. Levando em consideração a expressão dos alelos e o cruzamento entre dois indivíduos heterozigotos, responda as questões abaixo:',
    items: [
      ['Quais seriam as colorações atribuídas aos genótipos BB, Bb e bb nesta espécie?', 'BB: preta. Bb: preta, porque B é dominante. bb: branca.', ['BB e Bb: pretos.', 'bb: branco.']],
      ['Qual é a probabilidade do casal gerar, em três gestações, 2 filhotes brancos e um preto?', 'Em Bb × Bb, cada filhote é branco com probabilidade 1/4 e preto com 3/4. O filhote preto pode ser o 1º, o 2º ou o 3º: são 3 ordens possíveis. P = 3 × (1/4)² × (3/4) = 9/64, cerca de 14%.', ['P(branco) = 1/4 e P(preto) = 3/4.', 'Multiplica por 3 ordens possíveis.', '9/64.']],
      ['Qual é a probabilidade do casal gerar, em três gestações, um filhote branco, um preto e outro branco nesta ordem?', 'A ordem está fixada, então basta multiplicar: 1/4 × 3/4 × 1/4 = 3/64, cerca de 4,7%.', ['Não multiplica pelas ordens.', '3/64.']],
    ],
  },
  {
    code: 'b05', topicId: 'bio_ecologia', topic: 'Inversão térmica',
    prompt: 'A névoa que paira sobre toda a cidade de Juiz de Fora desde a tarde desta terça-feira (14/10/2014) é resultado de um fenômeno climático. De acordo com o geógrafo especialista em climatologia, Thiago Oliveira Santos, isso acontece devido à diferença de temperatura nas camadas da atmosfera, que cria uma espécie de barreira, impedindo a dispersão da poluição do ar. “Os poluentes estão todos concentrados, a barreira que se formou não deixa que eles se dispersem. E a camada em si não é prejudicial, mas os efeitos que ela gera podem ser, já que a qualidade do ar fica reduzida devido a concentração desses poluentes”, explicou o geógrafo especialista em climatologia.\n\nFonte: G1 – Zona da Mata (15/10/2014).',
    items: [
      ['Qual é o nome do fenômeno climático apontado pelo geógrafo?', 'Inversão térmica.', ['Inversão térmica.']],
      ['Explique como acontece a diferença de temperatura nas camadas da atmosfera, responsável por causar o fenômeno climático.', 'Normalmente, o ar próximo ao solo é mais quente; por ser menos denso, sobe e leva os poluentes. Em noites frias, de céu limpo e pouco vento, o solo perde calor depressa e esfria o ar junto a ele. Fica uma camada de ar frio e denso embaixo e uma de ar quente em cima. Como o ar frio não sobe, a circulação vertical para, e os poluentes ficam presos perto do solo.', ['O solo esfria o ar próximo a ele.', 'Ar frio e denso embaixo, ar quente em cima.', 'Sem correntes verticais, os poluentes não se dispersam.']],
      ['Quais são os problemas de saúde que podem ser ocasionados por esse fenômeno para os habitantes da cidade?', 'Principalmente problemas respiratórios: crises de asma, bronquite, rinite e infecções. Também podem ocorrer irritação dos olhos e da garganta e piora de doenças do coração. Crianças, pessoas idosas e quem já tem doença respiratória são os mais afetados.', ['Problemas respiratórios (asma, bronquite, rinite), irritação das mucosas ou saturnismo (intoxicação por chumbo).']],
    ],
  },
  {
    code: 'f01', topicId: 'fis_circuitos', topic: 'Circuito com duas baterias e chave',
    prompt: 'No circuito as baterias, ε₁ = 5 V e ε₂ = 3 V, são ideais e as resistências ôhmicas possuem o mesmo valor R = 5 Ω, os segmentos de fios e a chave S não possuem resistência.\n\n[ε₁ fica no ramo da esquerda, com o polo positivo para cima. No fio de cima, a chave S liga esse ramo ao resto do circuito. No fio de baixo, um resistor R liga os pontos c, sob ε₁, e a, sob ε₂. ε₂ fica entre os fios de cima e de baixo, com o polo positivo para baixo, no ponto a. À direita, dois resistores R em paralelo ligam o fio de cima ao de baixo, no ponto b.]\n\nO desenvolvimento é parte integrante da resposta; a mera resposta, sem justificativa, não é considerada.',
    figures: [['f01', 'Circuito com as baterias ε₁ e ε₂, a chave S aberta, um resistor R entre c e a e dois resistores R em paralelo à direita, conforme a descrição do enunciado.']],
    items: [
      ['Antes de a chave S ser fechada e em regime estacionário, qual o valor da corrente elétrica que circula no segmento de fio a-b e em qual sentido? Qual a potência elétrica dissipada nos dois resistores?', 'Com S aberta, só ε₂ alimenta os dois resistores da direita, em paralelo: Req = 5/2 = 2,5 Ω. A corrente é i = 3/2,5 = 1,2 A. Ela sai do polo positivo de ε₂, que está embaixo, portanto vai de a para b. Potência total: P = ε₂·i = 3 × 1,2 = 3,6 W, ou 1,8 W em cada resistor.', ['Req = 2,5 Ω.', '1,2 A, de a para b.', '3,6 W no total (1,8 W em cada um).']],
      ['Após um longo intervalo de tempo que a chave S foi fechada, qual o valor da corrente elétrica no resistor R entre o segmento de fio a-c e em qual sentido? Qual a potência elétrica fornecida pela bateria ε₁?', 'Na malha da esquerda, as duas baterias empurram a corrente no mesmo sentido, e as tensões se somam: ε₁ + ε₂ = R·i, logo i = 8/5 = 1,6 A. A corrente sai do positivo de ε₁, desce por ε₂ e volta pelo resistor de a para c. Potência fornecida por ε₁: 5 × 1,6 = 8 W.', ['Lei das malhas: ε₁ + ε₂ = R·i.', '1,6 A, de a para c.', '8 W.']],
      ['Após um longo intervalo de tempo que a chave S foi fechada, qual o valor da corrente elétrica que circula no segmento de fio a-b e em qual sentido?', 'Continua 1,2 A, de a para b. A bateria ε₂ é ideal e mantém 3 V entre os terminais dos dois resistores da direita, com a chave aberta ou fechada. Conferindo no nó a: por ε₂ passam agora 1,6 + 1,2 = 2,8 A.', ['A tensão nos resistores da direita continua 3 V.', '1,2 A, de a para b.']],
    ],
  },
  {
    code: 'f02', topicId: 'fis_eletromagnetismo', topic: 'Seletor de velocidades e aceleração',
    prompt: 'Uma partícula de massa mₚ, carga elétrica −q e vetor velocidade inicial vᵢ (orientado ao longo do eixo x positivo) entra em uma região do espaço que possui campo magnético constante e uniforme B (orientado ao longo do eixo z positivo) e campo elétrico constante e uniforme E (orientado ao longo do eixo y positivo), logo são perpendiculares entre si (conforme figura – parte A). A carga está alinhada com a fenda F₁.\n\n[Na figura, x aponta para a direita, y para cima e z sai da folha. Na parte B, a placa da fenda F₁ está no potencial 0 e a da fenda F₂, no potencial +δV.]\n\nO desenvolvimento é parte integrante da resposta; a mera resposta, sem justificativa, não é considerada.',
    figures: [['f02', 'Parte A: a partícula de carga −q entra pela esquerda entre duas placas, com E para cima e B saindo da folha, em direção à fenda F₁. Parte B: entre as fendas F₁, no potencial 0, e F₂, no potencial positivo, a partícula é acelerada e sai com velocidade final.']],
    items: [
      ['Encontre uma expressão para a intensidade do vetor velocidade inicial vᵢ para que a partícula viaje, dentro dos campos, em linha reta para que possa passar pela fenda F₁. Supondo que o módulo do campo magnético seja de 500 mT e o módulo do campo elétrico seja 10 V/m, qual a intensidade desta velocidade?', 'Para seguir em linha reta, a força elétrica (para baixo, pois a carga é negativa) e a magnética (para cima) devem se anular: q·E = q·vᵢ·B, logo vᵢ = E/B. Com B = 0,5 T, vᵢ = 10/0,5 = 20 m/s.', ['Forças de mesmo módulo e sentidos opostos.', 'vᵢ = E/B.', '20 m/s.']],
      ['Após passar pela fenda F₁ a partícula entra em uma região sujeita a uma diferença de potencial δV (como ilustrado na figura acima – parte B). Encontre uma expressão para o módulo do vetor velocidade final v_f da partícula ao passar pela fenda F₂ (as duas fendas estão alinhadas). Suponha que a massa da partícula seja mₚ = 1,6 × 10⁻²⁷ kg, que sua carga seja q = 1,6 × 10⁻¹⁹ C e que a diferença de potencial δV = 2,5 μV.', 'A carga negativa é atraída pela placa positiva e ganha energia cinética: mₚ·v_f²/2 = mₚ·vᵢ²/2 + q·δV, logo v_f = √(vᵢ² + 2·q·δV/mₚ). Como q/mₚ = 10⁸ C/kg, o segundo termo vale 2 × 10⁸ × 2,5 × 10⁻⁶ = 500. v_f = √(400 + 500) = 30 m/s.', ['Conservação de energia, com ganho de q·δV.', 'v_f = √(vᵢ² + 2qδV/m).', '30 m/s.']],
      ['Se, por algum motivo a intensidade do vetor velocidade inicial vᵢ for muito maior que o valor encontrado no item (a), o que ocorrerá com a partícula? Em outras palavras, para onde a partícula irá se dirigir?', 'A força magnética cresce com a velocidade (F = q·v·B), e a elétrica não muda. Com v muito maior que 20 m/s, a magnética vence, e a partícula se desvia para cima, no sentido positivo de y, em direção à placa superior. Ela não passa pela fenda F₁.', ['A força magnética supera a elétrica.', 'Desvio para cima (+y), sem passar por F₁.']],
    ],
  },
  {
    code: 'f03', topicId: 'fis_ondas_fundamentos', topic: 'Equação de uma onda eletromagnética',
    prompt: 'Em uma determinada região do espaço, onde se faz vácuo e na ausência de cargas e correntes, incide-se uma onda eletromagnética plana monocromática de comprimento de onda λ = 1,0 m. Considerando a direção de propagação da onda como sendo o eixo x (a orientação do eixo é −∞ à esquerda e +∞ à direita) e que a onda se propaga para a direita, se a onda é linearmente polarizada na direção do eixo y, com a amplitude do vetor campo elétrico dado por E₀ e que a amplitude do vetor campo elétrico é máximo no instante t = 0 s, pede-se: (dados: π = 3,14; velocidade da luz no vácuo: c = 3 × 10⁸ m/s)\n\nO desenvolvimento é parte integrante da resposta; a mera resposta, sem justificativa, não é considerada.',
    items: [
      ['Escreva uma expressão matemática para o vetor campo elétrico para esta onda.', 'E(x, t) = E₀·cos(kx − ωt) ĵ, com k = 2π/λ e ω = 2πf. O sinal de menos indica propagação para a direita; ĵ, a polarização em y. O cosseno é usado porque o campo é máximo em t = 0, na origem (x = 0).', ['Função cosseno, máxima em t = 0 (x = 0).', 'Argumento kx − ωt, para a onda que vai para a direita.', 'Direção y (ĵ) e amplitude E₀.']],
      ['Calcule o valor do vetor de onda e a frequência da onda.', 'k = 2π/λ = 2 × 3,14/1,0 = 6,28 rad/m, na direção x, sentido positivo. f = c/λ = 3 × 10⁸/1,0 = 3 × 10⁸ Hz. Com isso, ω = 2πf ≈ 1,88 × 10⁹ rad/s.', ['k = 6,28 rad/m (ou m⁻¹).', 'f = 3 × 10⁸ Hz.']],
    ],
    note: 'A resposta oficial escreve o vetor de onda na direção y; como a onda se propaga em x, a direção certa é x. O módulo é o mesmo.',
  },
  {
    code: 'f04', topicId: 'fis_ondulatoria', topic: 'Tubos sonoros abertos',
    prompt: 'Incide-se um fluxo de ar sobre dois tubos ocos cilíndricos constituídos do mesmo material, de mesma seção reta transversal, com as extremidades abertas e com comprimentos diferentes: um com comprimento L₁ e outro com L₂ < L₁. O som é produzido pela vibração da coluna de ar dentro dos tubos dos instrumentos.\n\nO desenvolvimento é parte integrante da resposta; a mera resposta, sem justificativa, não é considerada.',
    items: [
      ['Calcule as frequências de som emitidas por estes tubos em função do comprimento de cada tubo e da velocidade do som no ar, v_som.', 'Em um tubo aberto nas duas pontas, há um ventre em cada extremidade, e o comprimento do tubo contém um número inteiro de meias ondas: L = n·λ/2, logo λ = 2L/n. De f = v/λ, vêm: fₙ = n·v_som/(2L₁) no primeiro tubo e fₙ = n·v_som/(2L₂) no segundo, com n = 1, 2, 3...', ['L = nλ/2 para tubo aberto.', 'fₙ = n·v_som/(2L), para L₁ e L₂.']],
      ['Calcule a razão entre as frequências fundamentais dos dois tubos e indique qual dos dois tubos emite som mais agudo.', 'Com n = 1: f₁ = v_som/(2L₁) e f₂ = v_som/(2L₂). A razão é f₁/f₂ = L₂/L₁, menor que 1. O tubo 2, mais curto, tem a maior frequência e emite o som mais agudo.', ['f₁/f₂ = L₂/L₁.', 'O tubo mais curto (L₂) é o mais agudo.']],
    ],
  },
  {
    code: 'f05', topicId: 'fis_fisica_moderna', topic: 'Comprimento de onda de de Broglie',
    prompt: 'Em 1925, de Broglie postulou em sua tese de doutorado que deveria existir uma dualidade entre matéria e onda, por meio da hoje conhecida relação de de Broglie (p = h/λ), onde h = 6,62 × 10⁻³⁴ J·s. Se h é a constante de Planck e λ o comprimento de onda associada à matéria.\n\nO desenvolvimento é parte integrante da resposta; a mera resposta, sem justificativa, não é considerada.',
    items: [
      ['Com base na relação de de Broglie, calcule o comprimento de onda associado a uma pessoa com massa de 66,2 kg, correndo a uma velocidade de 10 m/s.', 'p = m·v = 66,2 × 10 = 662 kg·m/s. λ = h/p = 6,62 × 10⁻³⁴/662 = 1,0 × 10⁻³⁶ m.', ['p = 662 kg·m/s.', 'λ = 1,0 × 10⁻³⁶ m.']],
      ['Qual teria que ser o tamanho, em ordens de grandeza, de uma fenda para que se pudesse observar o efeito ondulatório dessa pessoa?', 'Da ordem de 10⁻³⁶ m. A difração só é perceptível quando a fenda tem tamanho parecido com o comprimento de onda. Como um próton mede cerca de 10⁻¹⁵ m, uma fenda assim não existe, e é por isso que não vemos o comportamento ondulatório de corpos do dia a dia.', ['Fenda da ordem do comprimento de onda.', '10⁻³⁶ m.']],
    ],
  },
  {
    code: 'q01', topicId: 'qui_organica_reacoes', topic: 'Alcenos: isomeria, ozonólise e adição',
    prompt: 'Dois alcenos isoméricos A e B estão representados a seguir. A respeito deles faça o que se pede:\n\n[A: (CH₃)₂C=C(CH₃)–CH₂CH₃. B: (CH₃)₂CH–C(CH₃)=CH–CH₃. Em B, os grupos CH(CH₃)₂ e CH₃ das pontas estão em lados opostos da dupla.]',
    figures: [['q01', 'Fórmulas de linha dos alcenos A e B, descritos no enunciado.']],
    items: [
      ['Qual o tipo de isomeria entre os alcenos A e B?', 'Isomeria plana de posição: a cadeia é a mesma, e muda a posição da dupla ligação. A é o 2,3-dimetilpent-2-eno e B, o 3,4-dimetilpent-2-eno.', ['Isomeria de posição (da dupla ligação).']],
      ['Desenhe as estruturas químicas dos produtos da reação de ozonólize, na presença de H₂O e zinco, do alceno A.', 'A dupla se rompe, e cada carbono dela passa a formar C=O. Produtos: propanona, CH₃–CO–CH₃, e butanona, CH₃–CO–CH₂CH₃. Os dois são cetonas, porque nenhum dos carbonos da dupla tem hidrogênio.', ['Propanona (acetona).', 'Butanona.']],
      ['Desenhe a estrutura química do produto da reação do alceno B com HCℓ em aquecimento.', '(CH₃)₂CH–CCl(CH₃)–CH₂CH₃, o 3-cloro-2,3-dimetilpentano. Pela regra de Markovnikov, o H se liga ao carbono da dupla que já tem hidrogênio, e o Cl, ao mais substituído, que forma o carbocátion terciário.', ['Cl no carbono da dupla que tem o grupo CH₃.', 'Estrutura (CH₃)₂CH–CCl(CH₃)–CH₂CH₃.']],
      ['Desenhe a estrutura química do isômero Z para o composto B.', 'No isômero Z, os grupos de maior prioridade ficam do mesmo lado da dupla. No carbono 3, a prioridade é do CH(CH₃)₂ sobre o CH₃; no carbono 2, é do CH₃ sobre o H. Portanto, desenha-se a dupla com o CH(CH₃)₂ e o CH₃ do carbono 2 do mesmo lado e, do outro lado, o CH₃ do carbono 3 e o H.', ['Prioridades: CH(CH₃)₂ sobre CH₃; CH₃ sobre H.', 'Os grupos prioritários ficam do mesmo lado da dupla.']],
    ],
  },
  {
    code: 'q02', topicId: 'qui_equilibrio', topic: 'Força de ácidos orgânicos',
    prompt: 'Ácidos orgânicos estão presentes em nosso cotidiano, principalmente em nossa alimentação. O vinagre, por exemplo, contém ácido acético a 5% e o ácido propanoico, por sua vez, é o responsável pelo aroma de alguns queijos. Os valores a seguir são as constantes de acidez de alguns desses ácidos.\n\n• Fórmico: 1,8 × 10⁻⁴\n• Acético: 1,8 × 10⁻⁵\n• 1-propanoico: 1,3 × 10⁻⁵\n• 1-butanoico: 1,5 × 10⁻⁵\n\nSobre os ácidos apresentados, responda o que se pede.',
    items: [
      ['De acordo com os dados do quadro acima, ordene os ácidos em ordem crescente de força de acidez.', 'Propanoico < butanoico < acético < fórmico. Quanto maior a constante de acidez, mais ionizado e mais forte é o ácido.', ['Propanoico < butanoico < acético < fórmico.']],
      ['Escreva a equação matemática da constante de equilíbrio para o ácido fórmico.', 'HCOOH(aq) + H₂O(l) ⇌ H₃O⁺(aq) + HCOO⁻(aq). Ka = [H₃O⁺]·[HCOO⁻]/[HCOOH] = 1,8 × 10⁻⁴.', ['Numerador: [H⁺] ou [H₃O⁺] e [HCOO⁻].', 'Denominador: [HCOOH].']],
      ['Em uma solução de 25 mL de ácido acético 0,10 mol·L⁻¹ foram adicionados 25 mL da solução de NaOH 0,10 mol·L⁻¹. O pH final da solução será ácido, neutro ou básico? Justifique sua resposta.', 'Básico. As quantidades são iguais, 0,025 × 0,10 = 2,5 × 10⁻³ mol de cada, e a neutralização é total: sobra uma solução de acetato de sódio. O acetato é a base conjugada de um ácido fraco e reage com a água: CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻. Os íons OH⁻ formados deixam o pH acima de 7 (a 25 °C).', ['Quantidades iguais de ácido e base: forma acetato de sódio.', 'O acetato sofre hidrólise e libera OH⁻.', 'pH básico.']],
    ],
  },
  {
    code: 'q03', topicId: 'qui_eletroquimica', topic: 'Bateria de níquel-cádmio',
    prompt: 'Existem vários tipos de pilhas e baterias disponíveis comercialmente. Entre eles, a bateria de níquel-cádmio, que foi amplamente utilizada em equipamentos eletrônicos por ser uma bateria recarregável e de fácil miniaturização. No entanto, esse tipo de bateria foi substituído por baterias como a “hidreto metálico” e de “íons-lítio”, que possuem menos riscos ambientais. Assim como em outras baterias, a níquel-cádmio utiliza uma pasta básica, na qual o KOH é usado como meio eletrolítico entre o ânodo e cátodo. A reação química dentro dessa bateria é:\n\nCd(s) + 2 Ni(OH)₃(s) → Cd(OH)₂(s) + 2 Ni(OH)₂(s)\n\nDados:\nCd(OH)₂(s) + 2 e⁻ → Cd(s) + 2 OH⁻(aq)   E(red) = −0,81 V\nNi(OH)₃(s) + e⁻ → Ni(OH)₂(s) + OH⁻(aq)   E(red) = +0,49 V\n\nSobre a bateria descrita acima, responda:',
    items: [
      ['Escreva a semi-reação que ocorre no cátodo.', 'Ni(OH)₃(s) + e⁻ → Ni(OH)₂(s) + OH⁻(aq). No cátodo ocorre a redução: o níquel passa de +3 a +2. Para acompanhar a equação global, a semirreação é multiplicada por 2.', ['Ni(OH)₃ + e⁻ → Ni(OH)₂ + OH⁻.']],
      ['Qual espécie está sofrendo oxidação?', 'O cádmio metálico, Cd(s), que passa de zero a +2 e forma Cd(OH)₂.', ['Cd (cádmio metálico).']],
      ['Calcule o valor do potencial dessa bateria.', 'ΔE = E(red) do cátodo − E(red) do ânodo = 0,49 − (−0,81) = 1,30 V. O potencial não é multiplicado por 2 quando a semirreação é.', ['ΔE = 0,49 − (−0,81).', '1,30 V.']],
    ],
    note: 'O caderno omite o sinal de mais antes dos elétrons na semirreação do cádmio e indica o Ni(OH)₃ como aquoso; aqui a equação foi completada, e o estado segue o da equação global.',
  },
  {
    code: 'q04', topicId: 'qui_cinetica', topic: 'Lei de velocidade da reação entre H₂ e NO',
    prompt: 'O gás hidrogênio pode reagir com o monóxido de nitrogênio para formar o gás nitrogênio e água líquida. A equação de velocidade da reação, em temperatura e pressão constantes, é dada abaixo:\n\nv = k·[H₂]·[NO]², onde k = 3 × 10⁴ L²·mol⁻²·h⁻¹\n\nSobre essa reação, responda:',
    items: [
      ['Escreva a equação química balanceada entre o H₂ e NO.', '2 H₂(g) + 2 NO(g) → N₂(g) + 2 H₂O(l).', ['Coeficientes 2, 2, 1 e 2.']],
      ['Qual a velocidade da reação quando temos [NO] = [H₂] = 1,0 × 10⁻³ mol·L⁻¹? Obs.: indique a unidade no valor final.', 'v = 3 × 10⁴ × (1,0 × 10⁻³) × (1,0 × 10⁻³)² = 3 × 10⁴ × 10⁻⁹ = 3 × 10⁻⁵ mol·L⁻¹·h⁻¹.', ['Substitui na lei de velocidade, com [NO] ao quadrado.', '3 × 10⁻⁵ mol·L⁻¹·h⁻¹.']],
      ['Admitindo-se que a formação do N₂(g) tem uma velocidade média igual a 0,05 mol·L⁻¹·min⁻¹, qual seria a massa do H₂O(l), em gramas, formada em 1 hora?', 'Para cada mol de N₂ formam-se 2 mol de H₂O: a velocidade da água é 0,10 mol·L⁻¹·min⁻¹. Em 60 min, 6,0 mol por litro. Massa: 6,0 × 18 = 108 g para cada litro de sistema.', ['Proporção 1 N₂ : 2 H₂O.', '6 mol/L em 1 h.', '108 g (por litro).']],
    ],
    note: 'No item b, o caderno imprime a concentração só em “mol”; a unidade da constante mostra que é mol·L⁻¹. No item c, o volume não é informado, e a massa vale para 1 litro.',
  },
  {
    code: 'q05', topicId: 'qui_equilibrio', topic: 'Decomposição do CaCO₃: Le Chatelier e entropia',
    prompt: 'O carbonato de cálcio está presente em nossa alimentação como fonte de reposição de cálcio. Esse composto é utilizado nos complexos vitamínicos e também encontrado em fertilizantes. Em determinada temperatura o carbonato de cálcio pode se decompor em:\n\nCaCO₃(s) ⇌ CaO(s) + CO₂(g)\n\nEntropias-padrão a 25 °C, com a unidade impressa na prova, cal·K⁻¹·mol⁻¹:\n• CaCO₃: 92,9\n• CaO: 39,8\n• CO₂: 213,6',
    items: [
      ['De acordo com o princípio de Le Chatelier indique quais fatores poderiam promover o deslocamento desse equilíbrio químico.', 'A temperatura, a concentração de CO₂ e a pressão, que atua sobre o CO₂, único gás do sistema. A decomposição é endotérmica: aquecer desloca o equilíbrio para a direita. Aumentar a pressão ou adicionar CO₂ desloca para a esquerda. Catalisador não desloca equilíbrio.', ['Temperatura.', 'Pressão (ou volume).', 'Concentração de CO₂.']],
      ['A partir da equação de decomposição, explique o motivo de não considerarmos o CaCO₃(s) para explicar o princípio de Le Chatelier.', 'Porque ele é um sólido puro. A concentração de um sólido (quantidade por volume do próprio sólido) é constante e não depende de quanto há no recipiente. Por isso, ele não aparece na constante, K = [CO₂], e acrescentar ou retirar parte dele não desloca o equilíbrio.', ['É sólido, com concentração constante.', 'Não entra na constante de equilíbrio nem o desloca.']],
      ['O que acontece com o equilíbrio químico quando CO₂(g) é removido do sistema.', 'Desloca-se para a direita, no sentido da decomposição, para repor o CO₂ retirado: mais CaCO₃ se transforma em CaO e CO₂. Se a remoção for contínua, a decomposição pode chegar ao fim.', ['Desloca para a direita (produtos).', 'Repõe o CO₂ removido.']],
      ['A partir dos valores das entropias-padrão de cada um dos participantes do processo, a 25 °C, calcule a variação de entropia (ΔS) da reação e descubra se o valor encontrado indica se ela tende a ser espontânea.', 'ΔS = (39,8 + 213,6) − 92,9 = +160,5, na unidade da tabela, por mol de CaCO₃. A entropia aumenta, pois se forma um gás a partir de um sólido, e isso favorece a espontaneidade. Só que o ΔS não decide sozinho: vale ΔG = ΔH − T·ΔS. Como a reação é endotérmica, ela não é espontânea a 25 °C e só passa a ser em temperaturas altas.', ['ΔS = produtos − reagentes = +160,5.', 'ΔS positivo favorece a espontaneidade, ainda que a decisão final dependa de ΔG.']],
    ],
    note: 'A tabela da prova usa cal, mas esses números são os valores conhecidos em joules, J·K⁻¹·mol⁻¹. No item d, a banca considera a reação “tende a ser espontânea” só porque ΔS é positivo; a resposta acrescenta o papel da temperatura.',
  },
];

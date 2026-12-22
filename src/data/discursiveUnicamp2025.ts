// Unicamp 2025, 2ª fase: o 1º dia (comum) e o 2º dia de Ciências Biológicas /
// Saúde, que nesse ano tinha 20 questões. Respostas escritas para o CRIVO e
// conferidas com a prova comentada da Comvest, item por item, sem copiar o
// texto. Canção, poema, charge, tira e postagem protegidos entram descritos.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const PROVAS = 'https://www.comvest.unicamp.br/vest2025/F2/provas';
const fig = (nome: string, alt: string) => ({ url: mediaUrl(`/question-media/discursivas/unicamp-2025/${nome}.webp`), alt });
const dia1 = { board: 'Unicamp / Comvest', year: 2025, sourceUrl: `${PROVAS}/2025F2redporingcn.pdf` } as const;
const bio = { board: 'Unicamp / Comvest', year: 2025, sourceUrl: `${PROVAS}/2025F2CB.pdf` } as const;

export const unicamp2025Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_unicamp_2025_d1_q01', topicId: 'por_texto', subject: 'Português',
    topic: 'O avesso da pele: capa, trecho e charge sobre a censura',
    prompt: 'O texto 1 é a capa do romance O avesso da pele, com uma legenda; o texto 2, um trecho em que o narrador relembra uma conversa com o pai; o texto 3 foi publicado quando o livro, sob a alegação de conter trechos impróprios a estudantes, foi retirado da rede pública de ensino de três estados brasileiros. As imagens estão no caderno oficial, no link da fonte; segue a descrição.\n\nTexto 1. Capa: um homem negro, de calção, está de pé sobre um trampolim, à beira de uma piscina. Sobre a sua pele cai a sombra da grade de uma janela, que também aparece na parede. Legenda: a pintura Trampolim – Banhista, do artista Antonio Obá, se refere ao ocorrido em um hotel da Flórida (EUA) em 1964: manifestantes mergulharam em uma piscina permitida apenas para pessoas brancas, e o dono do hotel, para impedir o protesto, atirou ácido na água.\n\nTexto 2. O pai dizia que “os negros tinham de lutar, pois o mundo branco havia nos tirado quase tudo e que pensar era o que nos restava”. E ainda: “É necessário preservar o avesso, você me disse. Preservar aquilo que ninguém vê. Porque não demora muito e a cor da pele atravessa nosso corpo e determina nosso modo de estar no mundo. [...] Pois entre músculos, órgãos e veias existe um lugar só seu, isolado e único. E é nesse lugar que estão os afetos.” (J. Tenório. O avesso da pele, 2020.)\n\nTexto 3. Desenho de Benett (Folha de S. Paulo, 12/3/2024), com o título “O avesso do avesso”: uma figura com a túnica e o capuz brancos da Ku Klux Klan espeta com uma lança as costas do homem negro da capa, que está sobre o trampolim. Nas costas dele, no lugar da sombra da grade, aparece a marca da bandeira do Brasil.',
    subItems: [
      { letter: 'a', prompt: 'Em que consiste o avesso a que o texto 2 se refere? Justifique sua resposta com elementos do texto 1 (capa e legenda) que remetem ao conteúdo do texto 2.' },
      { letter: 'b', prompt: 'A que gênero pertence o texto 3? Indique qual foi o objetivo do seu autor e justifique mencionando uma marca verbal e uma marca não verbal presentes nesse texto.' },
    ],
    modelAnswer: [
      'Item a: o avesso é a identidade interior, o lugar dos afetos e do pensamento, que não se reduz à cor da pele nem ao que o racismo associa a ela. Na capa, a sombra da grade sobre a pele do homem lembra uma prisão: o mundo exterior tenta aprisionar essa interioridade. Na legenda, o ácido jogado na piscina contra os manifestantes corresponde ao “mundo branco” que tira quase tudo dos negros e contra o qual é preciso lutar.',
      'Item b: é uma charge. O objetivo é criticar a retirada do livro das escolas e sugerir que o motivo real foi o racismo, e não os trechos “impróprios”. Marca verbal: o título “O avesso do avesso”, que retoma o nome do romance e aponta para o contrário do avesso, isto é, a própria pele. Marca não verbal: a figura vestida como membro da Ku Klux Klan ferindo o homem da capa. Também vale a bandeira do Brasil nas costas dele, que situa a violência no país.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...dia1, id: 'disc_unicamp_2025_d1_q02', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'Tira de João Bacellar: vocativo e condições de trabalho',
    prompt: 'Tira de João Bacellar, publicada no Instagram (@oreidascharges). A arte está no caderno oficial, no link da fonte; segue a descrição.\n\nCena 1. Jeremias trabalha em regime análogo à escravidão na colheita de tomate. Balão pontudo, em letras de grito: “Sem moleza, cambada!!!”\nCena 2. Javier é funcionário não registrado em uma dark kitchen no centrão de SP. Balão pontudo: “E aê, Bolívia!? É pra hoje [...]?!!”\nCena 3. Julyandersson sustenta a família prestando serviços para um app de entregas. Ele pedala na rua e ouve, em balão pontudo: “Ó a seta, arrombado!”\nCena 4. “...João Vítor é colaborador em uma start up que faz joguinhos para Android.” Num escritório, em balões arredondados, uma mulher diz: “Delivery de novo, Vitinho?” Ele come e responde: “Mas é que é tão prático e tão baratinho, dona Paola...”',
    subItems: [
      { letter: 'a', prompt: 'Nessa tira, há um mecanismo linguístico de referenciação que se repete em cada cena, na fala das personagens. Especifique qual é esse mecanismo e exemplifique-o. Qual é a sua função na construção do sentido da tira?' },
      { letter: 'b', prompt: 'A quarta cena contrasta com as outras três. Explique esse contraste e identifique três elementos textuais que a particularizam.' },
    ],
    modelAnswer: [
      'Item a: é o vocativo, termo com que se chama o interlocutor: “cambada”, “Bolívia”, “arrombado”, “Vitinho”, “dona Paola”. Ele revela a relação entre quem fala e quem ouve. Nas três primeiras cenas, o trabalhador é tratado por insulto ou pela origem; na quarta, por um apelido carinhoso. A diferença de tratamento denuncia a desigualdade das condições de trabalho.',
      'Item b: as três primeiras cenas mostram trabalho precário e humilhação; a quarta, um emprego confortável e uma conversa amistosa. Três elementos a particularizam: os diminutivos (“joguinhos”, “Vitinho”, “baratinho”); os balões arredondados, sem grito; e a palavra “colaborador” no lugar de “funcionário”. Também vale o diálogo: só nela o trabalhador responde. O contraste é irônico, porque a comida prática e barata depende dos trabalhadores das outras cenas.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2025_d1_q03', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'Machado de Assis, Casa Velha: agregada, senhora e calúnia',
    prompt: 'Em 1943, Lúcia Miguel-Pereira, importante estudiosa da obra de Machado de Assis, publicou em livro a novela Casa Velha, que havia aparecido seriadamente na revista A Estação entre janeiro de 1885 e fevereiro de 1886. Ao comparar essa novela com os primeiros romances machadianos, ela nos diz:\n\n“Lalau, a heroína de Casa Velha, é igualmente criada por uma viúva rica, cujo filho ama; a velha senhora lança mão de uma calúnia para separar os namorados e, desfeita esta, a moça se retrai, recusa entrar para uma família que a desdenhara; volta resignada, mas triste, ao meio humilde de onde sonhara sair (...)”.\n(L. Miguel-Pereira. Machado de Assis: estudo crítico e biográfico, 1988.)',
    subItems: [
      { letter: 'a', prompt: 'Considerando a casa como um microcosmo da sociedade brasileira dos tempos da Regência, identifique e explique as posições ocupadas pelas duas personagens femininas mencionadas no trecho.' },
      { letter: 'b', prompt: 'Reconte aqui, brevemente, a calúnia que separou Lalau de seu amado e como tal calúnia foi desfeita, citando os personagens envolvidos em ambos os processos. A seguir, tendo em conta a estrutura social do Brasil da época, ofereça uma interpretação para o fato de haver uma dificuldade na união entre Lalau e seu amado.' },
    ],
    modelAnswer: [
      'Item a: D. Antônia, a viúva rica, representa a classe senhorial: é proprietária de terras e de escravizados e tem prestígio político pelo marido, que foi ministro. Lalau é a agregada: livre e pobre, foi criada na casa e depende dos favores da senhora. Recebe afeto e educação, mas não é igual. As duas mostram o poder dos proprietários sobre pessoas livres sem posses, por meio do favor.',
      'Item b: para afastar o filho, Félix, de Lalau, D. Antônia dá a entender ao narrador, um padre, que a moça é filha de seu falecido marido, portanto irmã de Félix. O padre conta aos dois, que se separam. Depois, com a ajuda da tia de Lalau, ele descobre que ela não é filha do ex-ministro, embora ele tenha tido um caso com a mãe dela. Desfeita a mentira, Lalau recusa o casamento, por dignidade e em respeito à mãe. A dificuldade está na distância social: numa sociedade escravista e hierárquica, o herdeiro de uma família importante não deveria se casar com uma agregada.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...dia1, id: 'disc_unicamp_2025_d1_q04', topicId: 'por_lit_contemporanea', subject: 'Português',
    topic: 'José Paulo Paes e “Sabiá”: duas canções do exílio',
    prompt: 'Em 1843, Gonçalves Dias compôs o poema “Canção do exílio”, que serviu de inspiração a vários poetas ao longo do tempo. São exemplos o poema “Canção do exílio”, de José Paulo Paes (Prosas seguidas de odes mínimas, 1992), e a canção “Sabiá”, de Chico Buarque de Holanda e Tom Jobim. Os textos integrais estão no caderno oficial, no link da fonte; aqui vão o resumo e os versos de que a questão depende.\n\nJosé Paulo Paes: o eu lírico conta que um dia seguiu viagem “sem olhar sobre o meu ombro”. No caminho, “não vi terras de passagem / não vi glórias nem escombros”. Levou na mala um raminho de alecrim, apagou a luz da sala, fechou a porta da rua e jogou a chave ao mar. Andou tanto nessa rua “que já não sei mais voltar”.\n\n“Sabiá”: o eu lírico repete “Vou voltar / Sei que ainda vou voltar”. Quer ouvir de novo cantar uma sabiá, deitar à sombra de uma palmeira “que já não há” e colher a flor “que já não dá”. Diz que fez de tudo e nada adiantou para esquecer o seu lugar.',
    subItems: [
      { letter: 'a', prompt: 'Identifique, em cada poema, a posição do eu lírico em relação ao exílio. Justifique sua resposta apontando elementos de ambos os textos.' },
      { letter: 'b', prompt: 'Os dois poemas apresentam “negações”, a exemplo das que vemos nos versos “sem olhar sobre o meu ombro”, “não vi terras de passagem”, “não vi glórias nem escombros”, “que já não sei mais voltar”, “(...) uma palmeira que já não há”, “(...) a flor que já não dá”. Interprete comparativamente, em cada um dos poemas, o sentido da recorrência das negações.' },
    ],
    modelAnswer: [
      'Item a: em Paes, o exílio é escolhido e definitivo: ele parte “sem olhar sobre o meu ombro” e joga a chave ao mar, sem desejo de voltar. Em “Sabiá”, o exílio é uma separação que se quer encerrar: a repetição de “vou voltar”, com o verbo ir no presente indicando futuro, expressa certeza e desejo de retorno à terra da palmeira e da sabiá.',
      'Item b: em Paes, as negações marcam ruptura e indiferença: ele não olha para trás, nada vê no caminho e, por fim, não sabe mais voltar. O passado foi cortado. Em “Sabiá”, elas marcam perda: a palmeira “já não há” e a flor “já não dá”. O eu lírico quer recuperar o passado, mas o lugar mudou, e a volta completa é impossível. Num caso, nega-se o vínculo; no outro, o que se nega é a permanência daquilo que ainda se ama.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...dia1, id: 'disc_unicamp_2025_d1_q05', topicId: 'por_texto', subject: 'Português',
    topic: '“Decolonial”: jogo da velha, plataforma digital e soberania',
    prompt: 'Para o senso comum, no mundo contemporâneo “uma imagem vale mais que mil palavras”. Interprete a imagem e responda ao que se pede.\n\nA obra é “Decolonial”, de Raphael Nascimento, publicada no Instagram (@raphabaggas) em 2024. Está no caderno oficial, no link da fonte; segue a descrição: um jogo da velha em preto e branco. Dois quadros da diagonal, no alto à esquerda e no centro, trazem o logotipo da rede social X (antigo Twitter). Os três quadros da linha de baixo trazem círculos escuros cortados por uma faixa clara curva, como o círculo central da bandeira do Brasil.',
    subItems: [
      { letter: 'a', prompt: 'A imagem alude a uma polêmica ocorrida no Brasil, em 2024, envolvendo uma conhecida plataforma digital e o Legislativo. Identifique cada um dos jogadores a partir da metáfora visual do “jogo da velha” empregada pelo artista. Explique quem ganhou a partida e o que essa vitória simboliza no contexto nacional.' },
      { letter: 'b', prompt: 'Sabendo-se que “colonialismo” e/ou “colonialidade” se referem a estruturas de poder e de dominação entre nações, por que o artista Raphael Nascimento batizou a sua arte como “Decolonial”? Explique o sentido do emprego do prefixo “DE-” atribuído à “colonialidade”.' },
    ],
    modelAnswer: [
      'Item a: o jogador “X” é a rede social X, de Elon Musk; o jogador “O”, com o círculo da bandeira, é o Estado brasileiro, em especial o Supremo Tribunal Federal. O “O” ganhou, pois completou a linha de baixo, enquanto o X só marcou duas casas. A imagem remete ao caso em que a plataforma descumpriu decisões judiciais e a exigência de ter representante legal no país e acabou suspensa em 2024. A vitória simboliza a soberania nacional: empresa estrangeira que atua no Brasil tem de cumprir a lei brasileira.',
      'Item b: porque a obra se opõe à ideia de um Brasil submisso a uma empresa e a uma potência estrangeiras. O prefixo “de-” indica negação, desfazimento: decolonial é o que rompe com a colonialidade. No contexto, é a recusa de uma dominação que hoje pode ser digital, exercida por plataformas que não querem se submeter às leis do país.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2025_d1_q06', topicId: 'por_norma_culta', subject: 'Português',
    topic: 'Gírias: ciclo de vida, grupo e etarismo',
    prompt: 'Palavras são entes vivos: nascem e morrem, com toda uma história que pode ser curta ou longa. O legal das gírias é que elas nos permitem acompanhar esse ciclo em miniatura, como se estivéssemos num laboratório: vão do nascimento à morte, como qualquer palavra, mas com raras exceções (como bacana) percorrem rapidamente a distância entre os dois pontos. A brevidade da vida é o preço que pagam pela intensidade com que se jogam, cheias de ímpeto juvenil, em todos os excessos da missão de comunicar. Quanto tempo levará o atualíssimo verbo tankar, por exemplo, para virar peça de museu? Um dos efeitos de tanta efemeridade é que as gírias se esmeram em denunciar a idade de quem as usa. Um dia dei uma mancada: estranhei quando me disseram que a palavra mancada era arcaica. Fiz enquetes e acabei concluindo que, sim, o prazo de validade de mancada tinha vencido fazia tempo. Não tanto tempo, porém, que me permitisse retomá-la em chave irônica, como supimpa. Que mancada! Etarismo à parte, recomenda-se cuidado com essas coisas numa sociedade de adesão automática ao novo, em que envelhecer além de certa idade é encarado como uma espécie de gafe.\n(Adaptado de S. Rodrigues, Folha de S. Paulo, 23/7/2024.)',
    subItems: [
      { letter: 'a', prompt: 'Indique dois exemplos de gírias mencionadas no texto: uma que funcione como marcador social de idade e outra que funcione como pertencimento a um grupo. Justifique a sua resposta em cada caso.' },
      { letter: 'b', prompt: 'Descreva a analogia entre o ciclo de vida humana e o das gírias. No enunciado “envelhecer além de certa idade é encarado como uma espécie de gafe”, há uma crítica ao etarismo. Explique como essa crítica se aplica ao uso das gírias.' },
    ],
    modelAnswer: [
      'Item a: marcador de idade: “mancada” (ou “supimpa”). É tida como arcaica e, por isso, denuncia que quem a usa é mais velho, como o autor descobriu nas enquetes. Pertencimento a grupo: “tankar”, chamado de “atualíssimo”. Vem do vocabulário dos jogos digitais e identifica quem a usa como parte do grupo de jovens e jogadores.',
      'Item b: como as pessoas, as gírias nascem, têm uma juventude intensa, envelhecem e morrem, só que mais depressa. A crítica recai sobre a sociedade que valoriza só o novo e trata a velhice como erro. O mesmo preconceito atinge a linguagem: quem usa uma gíria antiga é visto como ultrapassado, como se tivesse cometido uma gafe. Discrimina-se a palavra velha e, por meio dela, a pessoa mais velha.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2025_d1_q07', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Bioluminescence: função e relações ecológicas',
    prompt: 'Leia o texto a seguir e responda em português.\n\n“In nature, glowing lights are a matter of survival: for fireflies, light attracts mates; for some jellyfish, the lightshows within their tissue-paper membranes shoo off predators.\n\nFor certain marine bacteria, making light is the ticket to a cozy home within squids and fish, which use that gifted glow to nullify their moonlit shadows or as a means to catch prey. The light is produced by a chemical reaction within a living organism and requires two unique chemicals: luciferin and either luciferase or a photoprotein. Most organisms with this capacity are found in the ocean, including fish, bacteria, and jellies. Some organisms, including fireflies and fungi, are found on land.”\n(Adaptado de lithub.com e education.nationalgeographic.org.)\n\nAo lado do texto há a foto de um animal marinho gelatinoso, com a legenda: “The body of this comb jelly is translucent, but exhibits bright light.”',
    subItems: [
      { letter: 'a', prompt: 'Tendo em vista o excerto, nomeie e descreva o fenômeno mencionado. Indique um benefício desse fenômeno para cada um dos organismos citados no primeiro parágrafo do texto.' },
      { letter: 'b', prompt: 'Considerando os organismos marinhos mencionados no texto, nomeie e descreva uma relação ecológica harmônica e uma desarmônica.' },
    ],
    modelAnswer: [
      'Item a: bioluminescência: um ser vivo produz luz por uma reação química em seu corpo, com luciferina e luciferase (ou uma fotoproteína). Para os vaga-lumes (“fireflies”), a luz atrai parceiros para a reprodução. Para algumas águas-vivas (“jellyfish”), ela afasta os predadores.',
      'Item b: harmônica: mutualismo entre bactérias luminosas e lulas ou peixes. As bactérias ganham abrigo no corpo do animal, e ele usa a luz para disfarçar a própria sombra ou atrair presas; os dois se beneficiam. Desarmônica: predação, em que o peixe ou a lula captura e come outros animais, atraídos pela luz; um se beneficia e o outro morre.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...dia1, id: 'disc_unicamp_2025_d1_q08', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Descartes and thinking machines: linguagem e inteligência',
    prompt: 'Leia o texto a seguir e responda em português.\n\n“René Descartes, one of the most influential philosophers in the modern era, laid down an important conceptual foundation for artificial intelligence. He posited that human beings are composed of two distinct substances, arguing that physical bodies can be examined objectively, whereas thoughts and mental states can only be known through introspection. This idea is often summarized as ‘I think, therefore I am’. He further argued that since thinking is essential to an individual’s existence, it must necessarily be possible for a being to think without possessing a physical body. This led him to believe in the possibility of creating a thinking machine that could operate much like a human being.\n\nFor Descartes, the key in determining whether something was capable of thinking was language processing. He believed that a machine could demonstrate evidence of true intelligence if it possessed the capacity to not only hold concepts and grasp thoughts through language, but also do so independently like we humans do.”\n(Adaptado de thecollector.com.)',
    subItems: [
      { letter: 'a', prompt: 'Quais são, de acordo com Descartes, os dois elementos que compõem os seres humanos? Explique qual deles é indispensável para a existência de um indivíduo e relacione sua explicação à célebre frase de Descartes.' },
      { letter: 'b', prompt: 'De acordo com o texto, qual é o fator indissociável do pensamento? Explique, com base na visão do filósofo, como esse fator está relacionado às condições para a existência de inteligência em máquinas, e qual o requisito para a inteligência artificial se aproximar da inteligência humana.' },
    ],
    modelAnswer: [
      'Item a: o corpo físico, que pode ser examinado de forma objetiva, e o pensamento (os estados mentais), conhecido só por introspecção. O indispensável é o pensamento: seria possível pensar sem ter corpo, mas não existir como indivíduo sem pensar. É o que resume “Penso, logo existo”: a prova da existência está no ato de pensar.',
      'Item b: a linguagem. Para Descartes, segundo o texto, é ela que mostra se algo é capaz de pensar: uma máquina daria prova de inteligência se conseguisse formar conceitos e apreender pensamentos por meio da linguagem. O requisito para se aproximar da inteligência humana é fazer isso com autonomia, de modo independente, como nós fazemos.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2025_d1_q09', topicId: 'fis_dinamica_impulsiva', subject: 'Física',
    topic: 'Colisão do asteroide: leis de conservação e fauna do Cretáceo',
    prompt: 'A convergência de eventos geológicos e climáticos ajudou a moldar os ecossistemas da América do Sul. No período Cretáceo, as florestas eram compostas predominantemente por gimnospermas, em contraste com as florestas com diversificação de angiospermas que emergiram após a megaperturbação que marcou o fim desse período e o início do Paleógeno. Essa megaperturbação foi causada pelo impacto de um grande asteroide, fato que provocou uma extinção em massa, a qual eliminou muitos seres vivos e reconfigurou a biodiversidade do planeta.\n(Adaptado de agencia.fapesp.br.)',
    subItems: [
      { letter: 'a', prompt: 'Cite duas leis de conservação da Física que devem ser utilizadas na descrição de uma colisão de um asteroide, na ausência de forças externas, com a superfície da Terra. Indique qual grandeza física tipicamente se conserva e qual não se conserva neste tipo de colisão, justificando sua resposta.' },
      { letter: 'b', prompt: 'Cite duas características da fauna que diferenciam os períodos abordados no texto, atribuindo cada uma das características ao seu período correspondente.' },
    ],
    modelAnswer: [
      'Item a: a lei da conservação da quantidade de movimento e a da conservação da energia. A quantidade de movimento do sistema asteroide-Terra se conserva, pois não há forças externas. A energia mecânica não se conserva: a colisão é inelástica, o asteroide fica incrustado na Terra, e parte da energia cinética vira calor, som e deformação do solo. A energia total, somadas todas as formas, continua a mesma.',
      'Item b: Cretáceo: predomínio dos grandes répteis, como os dinossauros. Paleógeno: extintos os dinossauros não avianos, os mamíferos se diversificaram e ocuparam os espaços deixados por eles.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...dia1, id: 'disc_unicamp_2025_d1_q10', topicId: 'fis_ondas_fundamentos', subject: 'Física',
    topic: 'Radiação UV que chega à derme e impacto do protetor solar',
    prompt: 'O Sol é fonte de luz natural, calor e energia, elementos imprescindíveis para a vida na Terra.',
    figures: [fig('d1-q10', 'Radiações do Sol sobre a pele em corte: UVC para na camada de ozônio; UVB a atravessa em parte e chega só à camada mais externa da pele; UVA atravessa a camada externa e chega à camada intermediária, a dos vasos sanguíneos')],
    subItems: [
      { letter: 'a', prompt: 'A radiação solar ultravioleta (UV) é constituída de três faixas de comprimento de onda (λ), a UVC (λ = 100 a 280 nm), UVB (λ = 280 a 320 nm) e UVA (λ = 320 a 400 nm). Analisando a figura, calcule a faixa de frequência da radiação solar que atinge a derme. Dado: velocidade da luz c = 3 × 10⁸ m/s.' },
      { letter: 'b', prompt: 'O uso de protetor solar UV é altamente recomendado para prevenção do câncer de pele. Por outro lado, seu uso tem causado preocupação em relação aos possíveis impactos ambientais. Cite um possível impacto, para os ecossistemas marinhos, do uso de protetores solares UV. Descreva o mecanismo pelo qual os protetores solares promovem tal impacto nos ecossistemas marinhos.' },
    ],
    modelAnswer: [
      'Item a: só a UVA chega à derme, a camada intermediária. Com f = c/λ: para 320 nm, f = 3 × 10⁸/(320 × 10⁻⁹) ≈ 9,4 × 10¹⁴ Hz; para 400 nm, f = 3 × 10⁸/(400 × 10⁻⁹) = 7,5 × 10¹⁴ Hz. A faixa vai de 7,5 × 10¹⁴ Hz a 9,4 × 10¹⁴ Hz.',
      'Item b: impacto: declínio de algas e corais, com efeito em toda a cadeia alimentar. Mecanismo: o produto sai da pele no banho de mar, e os seus componentes, ou o que resulta da decomposição deles pela luz, ficam na água costeira. Nas algas, causam estresse oxidativo e danificam as células, o que reduz a fotossíntese; com menos produtores, falta alimento aos demais. Também podem se acumular nos animais e aumentar de concentração a cada nível trófico.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q01', topicId: 'his_brasil_colonia', subject: 'História',
    topic: 'População quilombola: concentração no Nordeste e desafios atuais',
    prompt: 'População quilombola no Brasil por regiões (Censo, IBGE, 2022). Total: 1.327.802 quilombolas.\n• Nordeste: 905.415 (68,19%)\n• Sudeste: 182.305 (13,73%)\n• Norte: 166.069 (12,51%)\n• Centro-Oeste: 44.957 (3,39%)\n• Sul: 29.056 (2,19%)\n\nA partir da leitura dos dados, faça o que se pede.',
    subItems: [
      { letter: 'a', prompt: 'Cite dois fatores históricos que ocasionaram a maior concentração de quilombolas em uma região brasileira. Explique por que esses fatores impactaram tal concentração.' },
      { letter: 'b', prompt: 'Identifique e explique − considerando o contexto a partir do século XXI − dois desafios relativos aos territórios quilombolas no país.' },
    ],
    modelAnswer: [
      'Item a: a concentração está no Nordeste. 1) A economia açucareira: desde o século XVI, os engenhos usaram o trabalho de africanos escravizados em larga escala, e a região reuniu uma grande população negra. 2) A resistência por fugas e formação de quilombos, como Palmares: serras, matas e sertões afastados das vilas permitiam organizar comunidades autônomas. Muitas permaneceram na terra e deram origem às comunidades atuais.',
      'Item b: 1) A titulação das terras: a Constituição de 1988 reconheceu esse direito, mas o processo é lento e burocrático; sem o título, a comunidade vive em insegurança jurídica. 2) Os conflitos com interesses econômicos: grileiros, latifundiários e mineradoras avançam sobre os territórios, com expulsões e violência. Também valem o racismo e a falta de acesso a saúde e educação, e a preservação da memória e da cultura.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q02', topicId: 'geo_globalizacao_economica', subject: 'Geografia',
    topic: 'Internet: cooperação em Lévy, vigilância em Graham',
    prompt: '“O tipo de poder favorecido pela extensão do ciberespaço não é, evidentemente, o poder hierárquico, burocrático ou territorial à antiga. Cada vez mais, será um poder nascido da capacidade de aprender e de trabalhar de maneira cooperativa, relacionado com o grau de confiança e de reconhecimento recíprocos reinantes num contexto social.”\n(P. Lévy. A revolução contemporânea em matéria de comunicação. Revista FAMECOS, dezembro de 1998.)\n\n“Após se consolidar a abertura comercial da internet nas últimas décadas, constata-se que essa rede tem sido apropriada como um sistema global de monitoramento financeiro e civil por onde se desdobra a geopolítica do século XXI. Tanto o comércio global quanto as viagens aéreas são reorganizados para possibilitar a identificação, rastreamento e manutenção dos corpos e circulações sob controle. Telefones celulares e passaportes têm o potencial de transformar em dispositivos de rastreamento o objeto que os porta.”\n(Adaptado de S. Graham. Cidades sitiadas: o novo urbanismo militar, 2016.)',
    subItems: [
      { letter: 'a', prompt: 'A partir da leitura dos dois excertos, indique duas funções atribuídas à internet por cada um dos autores. Explique cada uma delas.' },
      { letter: 'b', prompt: 'Relacione o contexto de publicação de cada um dos excertos à leitura que os autores fazem sobre a potencialidade da internet.' },
    ],
    modelAnswer: [
      'Item a: Lévy: 1) aprendizagem e trabalho cooperativos, pois as pessoas constroem conhecimento em rede; 2) descentralização do poder, que deixa de vir da hierarquia e do território e passa a nascer da confiança e do reconhecimento mútuo. Graham: 1) monitoramento financeiro, pois a rede registra transações e fluxos do comércio global; 2) controle da circulação de pessoas, identificadas e rastreadas por celulares, passaportes e viagens.',
      'Item b: Lévy escreve em 1998, quando a internet comercial começava a se popularizar. Havia otimismo: ela parecia um espaço aberto, capaz de democratizar o saber e enfraquecer velhos poderes. Graham publica depois dos atentados de 11 de setembro de 2001 e da Guerra ao Terror, com a rede já dominada por grandes empresas e usada por Estados para vigiar. Por isso a vê como instrumento de controle e de militarização da vida nas cidades.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q03', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Passeio em Paris: permutação e menor caminho',
    prompt: 'Rayssa participou dos Jogos Olímpicos de Paris. Ela visitou quatro pontos turísticos da cidade: o Arco do Triunfo, a Catedral de Notre-Dame, o Museu do Louvre e a Torre Eiffel.',
    figures: [fig('bio-q03', 'Retas paralelas s (acima) e r (abaixo). Em s estão, em ordem, A (Arco do Triunfo), B, L (Louvre) e C; em r, G, E (Torre Eiffel) e F. AG e CF são perpendiculares às retas; BE é inclinado; N (Notre-Dame) está em CF, perto de C')],
    subItems: [
      { letter: 'a', prompt: 'Rayssa escolheu a melhor foto que tirou de cada um desses pontos turísticos e publicará uma por dia em suas redes sociais, ao longo de quatro dias consecutivos, sem repetir nenhuma foto. De quantas maneiras ela pode fazer isso? Justifique.' },
      { letter: 'b', prompt: 'Na figura, o Arco do Triunfo, a Catedral de Notre-Dame, o Museu do Louvre e a Torre Eiffel estão indicados pelos pontos A, N, L e E, respectivamente. Os segmentos de reta na figura representam ruas de Paris. As retas r e s são paralelas, e os segmentos de reta AG e CF são paralelos entre si e perpendiculares a r e s. Considere as distâncias AB = CN = 0,5, BL = 2,5, LC = 1, EF = 2,7 e BE = 1,7, dadas em quilômetros. Rayssa visitou os pontos turísticos na seguinte ordem: Arco do Triunfo, Torre Eiffel, Catedral de Notre-Dame e Museu do Louvre, percorrendo a menor distância possível, nas ruas indicadas na figura. Qual foi a distância que ela percorreu? Justifique.' },
    ],
    modelAnswer: [
      'Item a: é uma permutação das 4 fotos nos 4 dias: 4! = 4 × 3 × 2 × 1 = 24 maneiras.',
      'Item b: AC = 0,5 + 2,5 + 1 = 4 = GF, logo GE = 4 − 2,7 = 1,3. Seja B′ a projeção de B em r: GB′ = 0,5 e B′E = 0,8. Por Pitágoras, BB′² = 1,7² − 0,8² = 2,25, então BB′ = AG = CF = 1,5. De A a E: por B, 0,5 + 1,7 = 2,2; por G, 1,5 + 1,3 = 2,8; escolhe-se 2,2. De E a N: por F, 2,7 + (1,5 − 0,5) = 3,7; por B e C, 1,7 + 2,5 + 1 + 0,5 = 5,7; escolhe-se 3,7. De N a L: 0,5 + 1 = 1,5. Total: 2,2 + 3,7 + 1,5 = 7,4 km.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q04', topicId: 'mat_funcoes', subject: 'Matemática',
    topic: 'Funções compostas e inversa: parâmetros k e c',
    prompt: 'Considere as funções f(x) = x² + x + c e g(x) = x + k, onde c, k são números reais.',
    subItems: [
      { letter: 'a', prompt: 'Determine os valores de k e c para que se tenha f(g(1)) − g(f(1)) < 0.' },
      { letter: 'b', prompt: 'Sabendo que a equação f(x) = 0 tem uma única solução real, determine o(s) valor(es) de k para que a soma das soluções da equação f(g⁻¹(x)) = 1/4 seja igual a 2025, onde g⁻¹(x) denota a função inversa de g(x).' },
    ],
    modelAnswer: [
      'Item a: f(g(1)) = f(1 + k) = (1 + k)² + (1 + k) + c = k² + 3k + 2 + c. g(f(1)) = 2 + c + k. A diferença é k² + 2k = k(k + 2), negativa entre as raízes: −2 < k < 0. O c se cancela, logo pode ser qualquer número real.',
      'Item b: solução única: Δ = 1 − 4c = 0, então c = 1/4. A inversa é g⁻¹(x) = x − k. A equação fica (x − k)² + (x − k) + 1/4 = 1/4, ou (x − k)(x − k + 1) = 0, com soluções x = k e x = k − 1. A soma é 2k − 1 = 2025, logo k = 1013.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q05', topicId: 'mat_sequencias_matrizes', subject: 'Matemática',
    topic: 'Senha do cadeado: sistema linear com dígitos',
    prompt: 'Helena tem um cadeado cuja abertura depende de uma senha composta por 3 dígitos que são números inteiros de 0 a 9. Após definir a senha do cadeado, ela cola um adesivo com certo código no cadeado. Este código, no entanto, não é a senha do cadeado: deixar a senha anotada no cadeado seria um equívoco. Para obter a senha correta, (x, y, z), a partir do código (a, b, c), Helena usa a seguinte relação entre os dígitos do código e os dígitos da senha:\n\nx + y + z = a\nx + z = b\ny + z = c',
    subItems: [
      { letter: 'a', prompt: 'Se o código anotado por Helena fosse (9, 6, 3), qual seria a senha do cadeado?' },
      { letter: 'b', prompt: 'Passados alguns meses, Helena se esqueceu da senha. Para seu azar, o adesivo com o código se apagou parcialmente e só sobraram visíveis os dois primeiros dígitos: (6, 2, ?). Quais são todas as possíveis senhas? Justifique.' },
    ],
    modelAnswer: [
      'Item a: da primeira menos a segunda, y = 9 − 6 = 3. Da primeira menos a terceira, x = 9 − 3 = 6. Então z = 9 − 6 − 3 = 0. Senha: (6, 3, 0).',
      'Item b: y = 6 − 2 = 4 e x + z = 2, com x e z inteiros de 0 a 9. As possibilidades são x = 0 e z = 2, x = 1 e z = 1, x = 2 e z = 0. O terceiro dígito do código, c = 4 + z, seria 6, 5 ou 4, todos válidos. Senhas possíveis: (0, 4, 2), (1, 4, 1) e (2, 4, 0).',
    ],
    suggestedMinutes: 10,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q06', topicId: 'mat_funcoes', subject: 'Matemática',
    topic: 'Trave de equilíbrio: seno de 60º e altura máxima da parábola',
    prompt: 'A trave de equilíbrio é um aparelho de ginástica artística, no qual a atleta deve se equilibrar enquanto realiza movimentos coreográficos, saltos e giros. A Figura 1 (acima) representa a trave de equilíbrio. A trave é paralela ao solo e os pontos A, B e C formam um triângulo equilátero. A Figura 2 (abaixo) representa um dos movimentos realizados pela atleta.',
    figures: [fig('bio-q06', 'Acima: trave a 110 cm do solo; o pé é um segmento inclinado de B, na trave, até D, no solo, passando por C, e A, B e C formam um triângulo. Abaixo: parábola do centro de massa, de P1, a 189 cm do chão, ao ponto mais alto H, a 50 cm na horizontal, até P2, a 64 cm do chão e a 125 cm da saída')],
    subItems: [
      { letter: 'a', prompt: 'Sabendo que a distância da trave ao solo é de 110 cm, calcule o comprimento do segmento DB.' },
      { letter: 'b', prompt: 'A atleta realiza um salto de saída da trave, representado na Figura 2. Sabe-se que a trajetória do centro de massa da atleta é uma parábola. A distância horizontal entre a saída da trave e o local da aterrisagem é 125 cm e o ponto mais alto da trajetória (ponto H) é alcançado a 50 cm da saída da trave (distância horizontal). Sabe-se que, no momento da saída, o centro de massa está a 189 cm do chão (ponto P1) e que, no momento da aterrisagem, o centro de massa da atleta está situado a 64 cm do chão (ponto P2). Calcule a maior altura atingida pelo centro de massa da atleta durante esse movimento.' },
    ],
    modelAnswer: [
      'Item a: o ângulo em B do triângulo equilátero é 60º. Como a trave é paralela ao solo, DB faz 60º também com o chão. Então sen 60º = 110/DB e DB = 110/(√3/2) = 220√3/3 ≈ 127 cm.',
      'Item b: com a origem na vertical de H, y = h − a·x². Em P1, x = −50: h − 2 500a = 189. Em P2, x = 125 − 50 = 75: h − 5 625a = 64. Subtraindo, 3 125a = 125 e a = 1/25. Logo h = 189 + 2 500/25 = 189 + 100 = 289 cm.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q07', topicId: 'bio_microbiologia', subject: 'Biologia',
    topic: 'Dengue: por que só a fêmea transmite e a fase crítica',
    prompt: 'A dengue é uma doença viral transmitida pela fêmea de mosquitos, principalmente da espécie Aedes aegypti.\n(Figura adaptada de World Health Organization. Dengue: guidelines for diagnosis, treatment, prevention and control, 2009.)',
    figures: [fig('bio-q07', 'Curso da dengue em 10 dias. Fase febril, dias 1 a 3: temperatura perto de 40º e desidratação. Fase crítica, dias 3 a 6: sangramento e comprometimento de órgãos, plaquetas no nível mais baixo e pico da porcentagem de hemácias. Recuperação: plaquetas sobem e há reabsorção da sobrecarga de volume')],
    subItems: [
      { letter: 'a', prompt: 'Considerando o ciclo de vida do mosquito Aedes aegypti, explique por que apenas as fêmeas podem transmitir o vírus da dengue. Indique dois fatores ambientais que favorecem, no Sul, Sudeste e Centro-Oeste do país, a transmissão da dengue nos primeiros meses do ano.' },
      { letter: 'b', prompt: 'Sabe-se que infecções subsequentes aumentam o risco do desenvolvimento de dengue grave e que os pacientes podem apresentar uma fase crítica. Considerando as informações apresentadas na figura – relacionadas ao curso da doença –, qual é a alteração potencialmente associada ao sangramento? Justifique a sua resposta.' },
    ],
    modelAnswer: [
      'Item a: só a fêmea se alimenta de sangue, necessário para amadurecer os ovos; o macho vive de néctar e seiva. Ao picar alguém infectado, ela adquire o vírus, que se multiplica em seu corpo e passa a outra pessoa numa nova picada, pela saliva. Os dois fatores são a temperatura alta, que acelera o ciclo do mosquito, e as chuvas do verão, que formam criadouros de água parada.',
      'Item b: a queda das plaquetas. Na figura, o sangramento aparece na fase crítica, justamente quando elas estão no nível mais baixo. As plaquetas formam o tampão que fecha vasos lesados e participam da coagulação; com poucas, o risco de hemorragia aumenta.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q08', topicId: 'bio_evolucao', subject: 'Biologia',
    topic: 'Borboleta híbrida da Amazônia: mimetismo e bioindicadores',
    prompt: 'Um grupo de pesquisadores revelou que a borboleta Heliconius elevatus, da Amazônia, é uma espécie híbrida. A espécie se originou do cruzamento entre outras duas do mesmo gênero, H. melpomene e H. pardalinus, e acredita-se que a hibridização aconteceu há cerca de 180 mil anos, segundo análises genéticas.\n\nO caderno traz fotos das três espécies: o desenho das asas de H. elevatus, preto com manchas alaranjadas e faixa amarela, é muito parecido com o de H. melpomene.\n(Adaptado de revistapesquisa.fapesp.br.)',
    subItems: [
      { letter: 'a', prompt: 'A borboleta H. elevatus tem apenas 1% do material genético idêntico ao de H. melpomene, mas essa pequena proporção tem impacto na aparência, pois esses genes são os responsáveis por conferir o desenho e as cores nas asas. Sabe-se que a espécie H. melpomene é tóxica e tem um sabor desagradável. Explique, do ponto de vista evolutivo, a importância para a H. elevatus de ser parecida com uma espécie já existente ao invés de ter um padrão de desenho e cores completamente novo.' },
      { letter: 'b', prompt: 'Os liquens, assim como as borboletas, são reconhecidos como importantes indicadores biológicos. Explique duas razões pelas quais as borboletas podem ser consideradas indicadores biológicos no monitoramento ambiental.' },
    ],
    modelAnswer: [
      'Item a: os predadores já aprenderam a associar aquele desenho a um gosto ruim e o evitam. Parecida com H. melpomene, H. elevatus fica protegida desde o início, sobrevive mais e deixa mais descendentes: a seleção natural favorece a semelhança (mimetismo). Com um padrão novo, muitas seriam atacadas até que os predadores aprendessem a reconhecê-lo.',
      'Item b: 1) têm ciclo de vida curto, então a população responde depressa a mudanças de clima, poluição ou desmatamento. 2) são coloridas, ativas de dia e fáceis de observar e contar, o que permite acompanhar a área ao longo do tempo. Também vale a dependência de plantas específicas na fase de lagarta: se a vegetação muda, a borboleta some.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q09', topicId: 'bio_fisio_vegetal', subject: 'Biologia',
    topic: 'Germinação: giberelina, ácido abscísico e reservas',
    prompt: 'Uma etapa essencial no estabelecimento de plantas é a germinação das sementes. Nesse processo, o balanço hormonal determina a dormência, a germinação das sementes e o consumo de reservas para o crescimento das plântulas resultantes do desenvolvimento inicial do embrião. Sabe-se que plântulas não possuem folhas completamente expandidas e maduras e, portanto, são incapazes de produzir fotoassimilados suficientes para suportar o seu crescimento.',
    subItems: [
      { letter: 'a', prompt: 'Considerando a giberelina e o ácido abscísico, qual é a condição que determina a quebra da dormência de sementes? Além da atuação na germinação, cite uma resposta em plantas induzida pela giberelina e uma pelo ácido abscísico.' },
      { letter: 'b', prompt: 'Em relação às sementes de eudicotiledôneas, cite o tecido onde as reservas são encontradas e o principal polissacarídeo de reserva. Explique como as plântulas em crescimento utilizam esse composto de reserva das sementes.' },
    ],
    modelAnswer: [
      'Item a: a dormência acaba quando a giberelina aumenta e o ácido abscísico diminui, isto é, quando sobe a razão giberelina/ácido abscísico. A giberelina também alonga o caule e pode promover a floração e o crescimento de frutos. O ácido abscísico fecha os estômatos na falta de água e inibe o crescimento.',
      'Item b: a banca espera o endosperma e o amido. Em muitas eudicotiledôneas, como o feijão, essas reservas já passaram para os cotilédones quando a semente amadurece. Enzimas como a amilase quebram o amido em açúcares menores, até glicose. Eles vão para as partes em crescimento e entram na respiração celular, que fornece ATP e moléculas para formar novas células, até que as folhas façam fotossíntese suficiente.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q10', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Mudanças climáticas: evidências e Revolução Industrial',
    prompt: 'Durante a Conferência das Partes sobre Mudanças do Clima (COP28), realizada em dezembro de 2023, o secretário-geral das Nações Unidas, António Guterres, alertou: “Estamos em uma corrida contra o tempo... Nosso planeta está a minutos da meia-noite do limite de 1,5 °C... E o relógio não para”. (unric.org.)\n\nManchetes reproduzidas na prova (Nações Unidas Brasil):\n• ONU confirma que 2023 bate recorde de temperatura global (12/1/2024)\n• Oceanos quebraram recorde de temperatura todos os dias em um ano, indica levantamento (8/5/2024)\n• Com mais chuva, universidade do RS prevê novo recorde de cheia no Guaíba (12/5/2024)\n• ONU alerta para tempestades e inundações em plena guerra no Sudão: chuvas podem atingir áreas que abrigam mais de 136 mil deslocados pelo conflito (10/7/2024)',
    subItems: [
      { letter: 'a', prompt: 'Defina o que são mudanças climáticas. Considerando as informações apresentadas nos textos, indique duas evidências de que as mudanças climáticas estejam acontecendo.' },
      { letter: 'b', prompt: 'A Organização das Nações Unidas (ONU) aponta que, desde a Revolução Industrial, as atividades antrópicas são as grandes responsáveis pelas mudanças climáticas. Explique a relação entre a Revolução Industrial e as mudanças climáticas.' },
    ],
    modelAnswer: [
      'Item a: são alterações de longo prazo nos padrões de temperatura e de chuva, em escala global. Duas evidências: o recorde de temperatura global em 2023, com oceanos também em recorde; e as chuvas extremas com inundações em continentes diferentes, no Rio Grande do Sul e no Sudão.',
      'Item b: com a Revolução Industrial, a queima de combustíveis fósseis (carvão e, depois, petróleo e gás natural) passou a liberar grandes quantidades de CO₂. O gás se acumula na atmosfera e absorve parte da radiação infravermelha que a Terra emite. Isso intensifica o efeito estufa: mais calor fica retido, a temperatura média sobe e o regime de chuvas se altera.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q11', topicId: 'bio_zoologia', subject: 'Biologia',
    topic: 'Verme de Duna: limites do corpo gigante e teste de anti-helmíntico',
    prompt: 'No universo ficcional de Duna, criado pelo escritor Frank Herbert, existe uma criatura gigante que habita os desertos do planeta: o Shai-Hulud ou verme de areia. Trata-se de um anelídeo colossal de mais de 450 metros de comprimento quando adulto. (Adaptado de super.abril.com.br.)\n\nOs gráficos se referem ao item b (adaptados de R. Tyagi et al., Scientific Reports, 2019).',
    figures: [fig('bio-q11', 'Gráfico A, contagem de ovos nas fezes, em ovos por grama: mediana de cerca de 3 600 no controle e de cerca de 1 700 com butoconazol. Gráfico B, número total de vermes: mediana de cerca de 49 no controle e de cerca de 46 com butoconazol, com valores sobrepostos')],
    subItems: [
      { letter: 'a', prompt: 'Nessa obra de ficção, esses vermes movem-se pelas areias do deserto e não têm nenhum predador ou inimigo natural. Entretanto, no mundo real, tais vermes enfrentariam desafios biomecânicos e fisiológicos. Explique dois desafios, sendo um do ponto de vista respiratório e o outro do ponto de vista do sistema locomotor, para a existência desses vermes gigantes no planeta Terra.' },
      { letter: 'b', prompt: 'Um anti-helmíntico foi testado e a figura apresenta os resultados do experimento no qual hamsters infectados pelo parasita Ancylostoma ceylanicum foram tratados com Butoconazol. Com base na interpretação dos resultados da ação desse anti-helmíntico, o que pode ser concluído do experimento?' },
    ],
    modelAnswer: [
      'Item a: respiração: anelídeos terrestres respiram pela pele. Num corpo enorme, o volume cresce mais que a superfície, e a pele não captaria oxigênio suficiente para todas as células; além disso, ela precisa estar úmida, o que o deserto impede. Locomoção: o anelídeo se move com músculos que atuam sobre o líquido do corpo (esqueleto hidrostático). Sem ossos ou carapaça, essa estrutura não sustentaria nem moveria uma massa tão grande.',
      'Item b: o butoconazol reduz a postura de ovos, mas não elimina os vermes. No gráfico A, a contagem de ovos cai para cerca de metade; no B, o número de vermes quase não muda. O remédio diminui a reprodução e, portanto, a dispersão do parasita no ambiente, mas não cura o animal infectado.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q12', topicId: 'bio_zoologia', subject: 'Biologia',
    topic: 'Tubarões: vertebrados, respiração e papel no oceano',
    prompt: 'Em 2023, uma operação do Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis (IBAMA) apreendeu 28,7 toneladas de barbatanas de tubarão que seriam exportadas ilegalmente para a Ásia. As barbatanas são de duas espécies: tubarão Azul e tubarão Anequim. (Adaptado de gov.br/ibama.)',
    subItems: [
      { letter: 'a', prompt: 'Cite duas características que permitem classificar os tubarões como vertebrados. A remoção de barbatanas torna alguns tubarões incapazes de nadar com eficiência, fazendo com que afundem até o leito do oceano e morram. Explique a importância da natação para a respiração dos tubarões.' },
      { letter: 'b', prompt: 'A pesca direcionada a tubarões não é permitida no Brasil, pois a captura indiscriminada tem causado a diminuição drástica das populações, com várias espécies se tornando ameaçadas de extinção, como o tubarão Anequim. Explique dois impactos ecológicos da extinção dos tubarões no oceano.' },
    ],
    modelAnswer: [
      'Item a: coluna vertebral e crânio, ambos de cartilagem nos tubarões. Ao nadar, o tubarão faz a água entrar pela boca, passar pelas brânquias e sair pelas fendas branquiais; é nas brânquias que o O₂ entra no sangue e o CO₂ sai. Muitas espécies dependem desse movimento: paradas no fundo, a água não se renova sobre as brânquias e o animal morre por falta de oxigênio.',
      'Item b: 1) os tubarões são predadores de topo. Sem eles, as presas aumentam sem controle e consomem demais os organismos de que se alimentam, o que desequilibra toda a teia alimentar. 2) eles comem sobretudo animais velhos ou doentes; sem essa seleção, doenças se espalham mais e as populações de presas ficam menos saudáveis. Também vale o controle de espécies invasoras.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q13', topicId: 'bio_estrutura_fisio_celular', subject: 'Biologia',
    topic: 'Fumaça de cigarro: ciclo celular dos espermatócitos e placenta',
    prompt: 'A fumaça do cigarro contém mais de 4 mil produtos químicos, incluindo 60 carcinógenos. Os constituintes tóxicos da fumaça do cigarro que se acumulam no fluido seminal prejudicam a viabilidade e a fertilidade dos espermatozoides. Como consequência, as exposições crônicas à fumaça do cigarro podem causar toxicidade testicular e infertilidade masculina.\n(Gráfico adaptado de P. Esakky et al., Journal of Molecular Cell Biology, 2015.)',
    figures: [fig('bio-q13', 'Porcentagem de células após 24 horas. Controle, DMSO, barras brancas: G0-G1 cerca de 4%, S cerca de 17% e G2-M cerca de 79%. Fumaça, CSC, barras pretas: G0-G1 zero, S cerca de 75% e G2-M cerca de 25%')],
    subItems: [
      { letter: 'a', prompt: 'Em um experimento, os espermatócitos foram expostos a uma solução controle (DMSO, barras brancas) ou ao condensado da fumaça do cigarro (CSC, 100 mg/mL, barras pretas). Os resultados na figura representam as porcentagens de células obtidas nas fases G0-G1, S e G2-M, após 24 horas. Qual é o principal evento que ocorre na fase S do ciclo celular? Com base no experimento, o que o tratamento com CSC induziu nos espermatócitos? Justifique sua resposta.' },
      { letter: 'b', prompt: 'O tabagismo durante a gravidez é prejudicial tanto para a mãe quanto para o feto. Sabendo que os constituintes tóxicos da fumaça do cigarro atingem o feto, explique duas funções da estrutura transitória responsável pela interface entre a mãe e o feto durante a gestação.' },
    ],
    modelAnswer: [
      'Item a: na fase S o DNA é duplicado. O CSC atrasou o ciclo celular, com as células retidas na fase S: após 24 h, cerca de 79% das células do controle já estavam em G2-M, mas, com CSC, cerca de 75% continuavam em S e só 25% tinham avançado. A causa provável são danos ao DNA, que dificultam a replicação.',
      'Item b: é a placenta. 1) Nutrição e trocas: passam glicose, aminoácidos, água e O₂ da mãe para o feto, e CO₂ e ureia no sentido contrário. 2) Defesa: anticorpos (IgG) da mãe atravessam a placenta e dão imunidade passiva ao feto. Também vale a produção de hormônios, como hCG e progesterona, que mantêm a gestação.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q14', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Hemofilia: terapia gênica e herança ligada ao X',
    prompt: 'A hemofilia é uma doença hereditária recessiva, ligada ao cromossomo sexual X. Essa doença é resultante da deficiência nos fatores de coagulação sanguínea. A infusão intravenosa de fator de coagulação exógeno é o padrão atual de tratamento paliativo para pacientes com hemofilia. Infusões frequentes, de até três vezes por semana, são necessárias para atingir níveis que mantenham a resposta fisiológica normal do corpo para a integridade vascular e a fluidez do sangue.',
    subItems: [
      { letter: 'a', prompt: 'Em junho de 2023, a Food and Drug Administration (FDA) dos EUA aprovou o Roctavian, uma terapia gênica baseada em vetor viral para uso em adultos com hemofilia grave. Explique o princípio da terapia gênica para o tratamento da hemofilia. Por que esse método pode ser considerado curativo para a hemofilia?' },
      { letter: 'b', prompt: 'Considere que a filha do casal XᴴXᴴ e XʰY engravidou de um homem XʰY. Qual é a probabilidade de ela ser mãe de uma criança hemofílica? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: um vírus modificado, sem capacidade de causar doença, leva às células do paciente uma cópia funcional do gene do fator de coagulação. Essas células passam a transcrever e traduzir o gene. É considerado curativo porque o próprio corpo passa a produzir o fator, de forma estável e duradoura; a infusão é paliativa porque só repõe por pouco tempo uma proteína pronta.',
      'Item b: 50%. A filha recebe Xᴴ da mãe e Xʰ do pai: é XᴴXʰ, portadora sem a doença. No cruzamento XᴴXʰ × XʰY, os filhos possíveis são XᴴXʰ (25%, normal), XʰXʰ (25%, menina hemofílica), XᴴY (25%, normal) e XʰY (25%, menino hemofílico). Probabilidade: 25% + 25% = 50%.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q15', topicId: 'qui_radioatividade', subject: 'Química',
    topic: 'Flúor-18 no exame PET: decaimento e segurança',
    prompt: 'A exposição do ser humano à radioatividade é possível desde que feita de forma segura e em ambiente controlado. Os radiofármacos, que são medicamentos radioativos, são utilizados, em medicina, tanto no diagnóstico quanto no tratamento de doenças. Atualmente, o ¹⁸F (Z = 9) é um dos principais radionuclídeos utilizados, sob a forma do fármaco 2-desoxi-2-(¹⁸F)fluoro-D-glicose (¹⁸F-FDG), em exames de diagnóstico de doenças no cérebro, como tumores. Uma vez aplicado, esse radiofármaco entra na célula e, com isso, torna lesões, como tumores, mais visíveis ao exame de tomografia por emissão de pósitrons (partículas β⁺), gerando o núcleo estável ¹⁸O (Z = 8). Nesse processo de decaimento, o tempo de meia-vida do ¹⁸F é de aproximadamente 110 minutos.',
    subItems: [
      { letter: 'a', prompt: 'A instrução para a realização desse exame informa que o paciente deve permanecer 1 hora em repouso depois da administração intravenosa do material radioativo ¹⁸F-FDG. Imediatamente após o período de repouso, o exame é realizado e finalizado em 30 minutos. Ao final do exame, o paciente é liberado sem restrições dietéticas ou de radioproteção. Considerando as informações dadas até então, construa a curva de decaimento do radiofármaco. Determine a porcentagem restante de radiofármaco, em relação à quantidade inicial de 100%, 4 horas depois de o paciente ter finalizado o exame.' },
      { letter: 'b', prompt: 'Considerando o que está no texto principal e nas informações do item a, faz-se a seguinte afirmação: um radiofármaco para diagnóstico por imagem deve emitir uma radiação “incapaz de atravessar o corpo humano e, ao contrário de um radiofármaco terapêutico (para tratamento), deve promover o mínimo possível de interações lesivas aos tecidos vivos”. Indique se você concorda totalmente, se concorda parcialmente ou se discorda totalmente dessa afirmação. Justifique sua escolha.' },
    ],
    modelAnswer: [
      'Item a: a curva é decrescente e cai à metade a cada 110 min: marque (0; 100%), (110 min; 50%), (220 min; 25%) e (330 min; 12,5%) e una os pontos com uma curva suave. Tempo total desde a aplicação: 60 + 30 + 240 = 330 min = 3 meias-vidas. Resta 100%/2³ = 12,5%.',
      'Item b: concordo parcialmente. A primeira parte está errada: no diagnóstico por imagem, a radiação precisa sair do corpo para ser captada pelos detectores externos. No PET, o pósitron se aniquila com um elétron e gera raios gama, que atravessam os tecidos. A segunda parte está certa: o objetivo é só localizar a lesão, então o dano às células deve ser o menor possível; já na terapia, a radiação serve para destruir células doentes.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q16', topicId: 'qui_oxirreducao', subject: 'Química',
    topic: 'Telhas: matérias-primas, clima e aço galvanizado',
    prompt: 'Ao construir uma moradia, uma pessoa leva em conta uma série de parâmetros para a escolha dos materiais: preço, conforto, durabilidade, beleza e harmonia na composição do projeto final. Se for mais além, ela também pode usar, ainda no que diz respeito à escolha dos materiais, critérios como as condições de produção e os potenciais impactos ambientais desses materiais ao longo de seu ciclo de vida. Com isso, as escolhas feitas podem contribuir para uma maior sustentabilidade do planeta.',
    figures: [fig('bio-q16', 'Vida útil, em anos, contra gramas de zinco por m², de 153 a 916. Quatro retas crescentes, do ambiente mais ameno ao mais agressivo: rural, que chega a cerca de 73 anos; marinha, cerca de 53; industrial, cerca de 37; e industrial severa, cerca de 24')],
    subItems: [
      { letter: 'a', prompt: 'Considere 2 tipos de telhas: a de fibrocimento e a sanduíche (formada por alumínio e isopor). (i) Informe os recursos naturais utilizados para fabricação de cada tipo de telha. (ii) Comente os potenciais impactos da produção dessas telhas nas mudanças climáticas.' },
      { letter: 'b', prompt: 'A figura foi obtida de um estudo sobre telhas de aço revestidas com zinco (galvanizadas). Considerando as informações contidas na figura, (i) aponte os parâmetros de análise considerados nesse caso e (ii) cite duas conclusões que podem ser obtidas.' },
    ],
    modelAnswer: [
      'Item a: (i) fibrocimento: calcário e argila (silicatos), que formam o cimento, e fibras, sobretudo vegetais. Sanduíche: bauxita, de onde se obtém o alumínio, e petróleo, matéria-prima do isopor (poliestireno). (ii) As duas emitem CO₂ e intensificam o efeito estufa. No cimento, o calcário aquecido libera CO₂ (CaCO₃ → CaO + CO₂) e os fornos queimam combustível. No alumínio, a eletrólise gasta muita energia elétrica. A mineração e o desmatamento somam impacto nos dois casos.',
      'Item b: (i) a quantidade de zinco por m², a vida útil em anos e o ambiente de exposição (rural, marinho, industrial e industrial severo). (ii) 1: quanto mais zinco por m², maior a vida útil, em qualquer ambiente. 2: para a mesma quantidade de zinco, quanto mais agressivo o ambiente, menor a vida útil: a rural dura mais e a industrial severa, menos.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q17', topicId: 'qui_eletroquimica', subject: 'Química',
    topic: 'Célula a combustível com urina: equação global e elétrons',
    prompt: 'Células a combustível microbianas (CCMs) surgiram para contribuir como uma fonte alternativa para a geração de energia. As CCMs utilizam microrganismos eletroativos para transferir elétrons de moléculas orgânicas para um eletrodo. Dentre os substratos orgânicos utilizados para alimentar o compartimento anódico das CCMs e produzir eletricidade, destaca-se o uso da urina humana como fonte alternativa para geração de energia elétrica. Dos sólidos dissolvidos na urina, a ureia é o componente majoritário, podendo chegar a 23 gramas por litro. Como cada pessoa urina em média 2 litros por dia, a produção mundial média de urina chega aos 1,6 × 10¹⁰ litros/dia, tornando-se um recurso inestimável.\n\nDados: fórmula da ureia, (NH₂)₂CO; número de oxidação (NOX) do nitrogênio na ureia = −3.',
    figures: [fig('bio-q17', 'Célula a combustível microbiana: a urina humana, com ureia, entra no compartimento em que há um eletrodo coberto de microrganismos; CO₂ e N₂ saem por cima. Um fio com a bioeletricidade liga esse eletrodo ao outro, na parede, separado por uma membrana, onde entra O₂ e sai H₂O')],
    subItems: [
      { letter: 'a', prompt: 'A figura ilustra uma CCM. Em seu compartimento anódico, há um microrganismo agregado ao eletrodo, onde ocorre a transformação da ureia em alguns produtos, entre eles a água. Essa água produzida também sai do sistema, através de uma membrana semipermeável, juntamente com a água da própria urina. Observando a figura, (i) escreva a equação química da reação global que ocorre na CCM e (ii) determine quantos mols de elétrons passam pelo circuito na transformação total de 1 mol de ureia.' },
      { letter: 'b', prompt: 'A ureia, presente na urina, pode ser convertida em fertilizante na forma de íons amônio, se adicionada ao solo. Considerando as informações do texto inicial, qual seria a massa de íons amônio obtida a partir da conversão de 100% da ureia da urina de uma pessoa em um dia?' },
    ],
    modelAnswer: [
      'Item a: (i) entram ureia e O₂; saem CO₂, N₂ e H₂O: (NH₂)₂CO + 3/2 O₂ → CO₂ + N₂ + 2 H₂O. (ii) O nitrogênio vai de −3 na ureia a 0 no N₂: cada N perde 3 elétrons. Como há 2 N por molécula, passam 6 mol de elétrons por mol de ureia. Confere com o oxigênio: 3 átomos de O ganham 2 elétrons cada.',
      'Item b: massa de ureia por dia: 2 L × 23 g/L = 46 g. Cada mol de ureia (60 g) tem 2 N e forma 2 mol de NH₄⁺ (2 × 18 = 36 g). m = 46 × 36/60 = 27,6 g de NH₄⁺.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q18', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Pecuária: balanço de carbono e CO₂ equivalente',
    prompt: 'Recentemente, um grupo de pesquisadores da Embrapa investigou a associação entre a produtividade de carne bovina e o balanço de carbono gerado para quatro tipos diferentes de manejo. Na determinação do balanço de carbono (CO₂ total), os pesquisadores levaram em conta, além da própria emissão de CO₂ e do seu sequestro pela plantação consorciada de árvores, as emissões de metano entérico (CH₄) e óxido nitroso (N₂O). O CO₂ total foi obtido pela diferença entre a quantidade de gases de efeito estufa removidos da atmosfera e a quantidade de gases de efeito estufa emitidos.\n\nManejo: CO₂ total (t CO₂ por hectare por ano); produtividade de carne (kg por hectare)\n• Pastagem irrigada com alta lotação: −13,40; 1386\n• Pastagem sem irrigação com alta lotação: 0,14; 867\n• Pastagem sem irrigação com lotação média: 1,30; 656\n• Pastagem degradada: −6,23; 221',
    subItems: [
      { letter: 'a', prompt: 'Considere que você seja um pecuarista que visa a maximizar seu rendimento financeiro, mas que ao mesmo tempo se preocupa em não impactar, com sua atividade econômica, o meio ambiente. Levando em conta esses pressupostos, indique a condição que seria a mais adequada em seu caso. Justifique sua resposta, levando em conta os dados da tabela e as informações do texto inicial.' },
      { letter: 'b', prompt: 'Cada gás do efeito estufa é capaz de reter calor em determinada intensidade. Tal capacidade pode ser comparada à capacidade do CO₂ de realizar a mesma função, denominado CO₂eq. Para calcular o CO₂eq, basta multiplicar a quantidade de um gás de efeito estufa pelo seu potencial de aquecimento global (PAG). Na pesquisa feita pela Embrapa, para um mesmo manejo, duas metodologias (com diferentes valores de PAG) foram usadas para fazer a conversão da quantidade de gases CH₄ e N₂O em CO₂eq: AR4 (PAG CH₄ = 21, N₂O = 310) e AR5 (PAG CH₄ = 27,75, N₂O = 265). O valor do CO₂eq (CH₄ + N₂O) calculado por AR4 foi menor do que o valor encontrado aplicando AR5. Considerando todas essas informações, qual gás foi emitido em maior quantidade neste manejo: CH₄ ou N₂O? Explique.' },
    ],
    modelAnswer: [
      'Item a: pastagem sem irrigação com alta lotação. O CO₂ total é o removido menos o emitido, então o valor positivo significa que se remove mais do que se emite. Isso exclui a irrigada (−13,40) e a degradada (−6,23). Entre as duas com saldo positivo, a de alta lotação produz mais carne: 867 contra 656 kg por hectare.',
      'Item b: CH₄. Sejam m e n as quantidades de CH₄ e N₂O. AR4 < AR5 dá 21m + 310n < 27,75m + 265n, ou 45n < 6,75m. Logo m > 6,7n: a emissão de CH₄ foi mais de seis vezes a de N₂O. De AR4 para AR5, o PAG do CH₄ sobe pouco e o do N₂O cai muito; o total só aumenta se houver bem mais CH₄.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q19', topicId: 'qui_termoquimica', subject: 'Química',
    topic: 'Hidrogênio a partir de glicose: cinética e entalpia',
    prompt: 'A produção enzimática de hidrogênio a partir da glicose e água foi estudada do ponto de vista cinético e termodinâmico, revelando ser possível obter alto rendimento de H₂ em condições suaves de reação: temperatura ambiente e pressão atmosférica. Com melhorias tecnológicas e integração com células de combustível, essa tecnologia também permitiria resolver alguns dos desafios associados ao armazenamento, à distribuição e à infraestrutura na economia baseada no H₂.\n\nA equação química que representa quantitativamente o resultado desse processo é: C₆H₁₂O₆(aq) + 6 H₂O(aq) → 12 H₂(g) + 6 CO₂(g).',
    figures: [
      fig('bio-q19', 'Velocidade instantânea de formação, em mmol por hora, contra o tempo, de 0 a 18 h. H₂, linha cheia: sobe até cerca de 0,43 perto de 4 h e cai devagar até 0,3. CO₂, linha tracejada: pico de cerca de 0,75 em 1,5 h, cerca de 0,21 em 4 h e perto de 0,1 depois de 5 h'),
      fig('bio-q19b', 'Diagrama de energia. Patamar de baixo: 6 CO₂ + 12 H₂O. Patamar do meio: C₆H₁₂O₆ + 6 H₂O, ao qual se chega com ΔH = +2808 kJ, liberando 6 O₂. Patamar mais alto: 6 CO₂ + 12 H₂, de onde se volta ao de baixo com 6 O₂ e ΔH = −3430 kJ'),
    ],
    subItems: [
      { letter: 'a', prompt: 'O primeiro gráfico mostra a velocidade instantânea de formação de hidrogênio e dióxido de carbono em função do tempo do processo estudado. Levando em conta essas informações, em que tempo a razão entre as velocidades instantâneas de formação dos produtos se iguala à razão entre seus coeficientes estequiométricos? Justifique.' },
      { letter: 'b', prompt: 'Do ponto de vista termodinâmico, para a discussão dos resultados os autores utilizam o diagrama de energia (aqui incompleto). A partir desse diagrama, resolva: (i) no decorrer do processo sob estudo, o meio reacional tenderia a um aumento ou a uma diminuição da temperatura? Justifique. (ii) Calcule o valor da entalpia molar da reação de formação da água.' },
    ],
    modelAnswer: [
      'Item a: a razão dos coeficientes H₂/CO₂ é 12/6 = 2. No gráfico, a velocidade do H₂ é o dobro da do CO₂ em cerca de 4 horas: v(H₂) ≈ 0,42 e v(CO₂) ≈ 0,21 mmol/h, razão ≈ 2. Antes, a razão é menor que 2; depois, é maior.',
      'Item b: (i) diminuição. Os produtos, 6 CO₂ + 12 H₂, estão num patamar mais alto que os reagentes, C₆H₁₂O₆ + 6 H₂O; a reação é endotérmica e retira calor do meio. Pelo diagrama, ΔH = 3430 − 2808 = +622 kJ por mol de glicose. (ii) O trecho de −3430 kJ corresponde a 12 H₂ + 6 O₂ → 12 H₂O. Por mol de água: −3430/12 ≈ −286 kJ/mol.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2025_bio_q20', topicId: 'qui_inorganica', subject: 'Química',
    topic: 'Crise da água: captação atmosférica e papel da Química',
    prompt: 'De acordo com a ONU, i) um terço da população mundial não tem acesso a água potável, ii) as águas transfronteiriças são responsáveis por 60% dos fluxos de água doce do mundo e iii) nos últimos 50 anos os desastres relacionados à água representam 70% de todas as mortes relacionadas a desastres naturais.',
    figures: [fig('bio-q20', 'Ciclo da água com seis círculos vazios: junto da precipitação, da vegetação natural, da agricultura irrigada, da indústria, da cidade e do mar, aonde chega a água devolvida pela agricultura, pela indústria e pela cidade')],
    subItems: [
      { letter: 'a', prompt: '“As sociedades humanas estão mudando onde e como a água flui através da atmosfera. No entanto, tais alterações no ciclo atmosférico da água não estão sendo gerenciadas, nem se tem uma ideia real do rumo que estas alterações poderão tomar no futuro.” Essas afirmações fazem parte do artigo intitulado (em tradução livre) “Céu seco: cenários futuros para modificações humanas do ciclo da água atmosférica”, publicado na revista Global Sustainability em 2024. Num contexto próximo a esse, em 2023, outro artigo, dessa vez intitulado (também em tradução livre) “Captação de água atmosférica: uma revisão de técnicas, desempenho, soluções de energia renovável e viabilidade”, foi publicado na revista Energy. Considerando essas informações, comente de que forma os objetivos do segundo artigo i) confirmariam as preocupações expressas no primeiro artigo e ii) contemporizariam a principal preocupação expressa no título do primeiro artigo.' },
      { letter: 'b', prompt: 'Num dado sentido, a crise mundial da água pode se manifestar por “1) escassez de água, 2) excesso de água ou 3) água muito poluída”, em escala local ou global. Na figura que representa o ciclo da água, atribua os números 1, 2 e 3 a três dos seis círculos que julgar mais apropriados. Os números só podem ser usados uma única vez. Dentre as atribuições 1, 2 e 3, em qual delas e de que forma a Química pode melhor contribuir para a solução desse problema? Exemplifique e explique sua resposta, levando em conta a sua atribuição dos números na figura.' },
    ],
    modelAnswer: [
      'Item a: (i) o segundo artigo confirma a preocupação porque propõe mais uma interferência humana: retirar água da atmosfera muda onde e como ela circula, e o efeito em larga escala não é conhecido. (ii) Ele atenua o temor do “céu seco” porque estuda técnicas para obter água do vapor do ar, com energia renovável, e abastecer lugares onde falta chuva.',
      'Item b: uma atribuição possível: 1 (escassez) na precipitação, pois sem chuva falta água; 2 (excesso) na cidade, onde o solo impermeável causa enchentes; 3 (poluição) no mar, que recebe os rejeitos da agricultura, da indústria e da cidade. A Química contribui melhor no 3. No tratamento, a coagulação com sulfato de alumínio retira partículas, a neutralização corrige o pH, a precipitação retira metais pesados e a oxidação com cloro ou ozônio destrói contaminantes. Também previne, com processos industriais que geram menos poluentes.',
    ],
    suggestedMinutes: 15,
  },
];

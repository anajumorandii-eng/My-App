// Fuvest 2023, 2ª fase, caderno de Direito: as 10 questões de Português do
// 1º dia e G01–G04, H01–H04 e M01–M04 do 2º dia. Mesmo padrão dos anos
// seguintes: enunciado transcrito do caderno oficial, resposta-modelo do
// CRIVO conferida com o caderno de "abordagens esperadas" da banca (que não é
// copiado), e figura de terceiros descrita no enunciado.
//
// O caderno de abordagens de 2023 traz as respostas como imagem, não como
// texto; foram lidas por OCR das páginas e conferidas à vista onde o OCR
// falhou (gráficos e fórmulas).

import type { DiscursiveQuestion } from '../types';

const D1 = 'https://www.fuvest.br/wp-content/uploads/fuvest_2023_segunda_fase_dia_1.pdf';
const D2 = 'https://www.fuvest.br/wp-content/uploads/fuvest_2023_segunda_fase_dia_2.pdf';

const dia1 = { board: 'Fuvest', year: 2023, subject: 'Português', sourceUrl: D1 } as const;
const dia2 = { board: 'Fuvest', year: 2023, sourceUrl: D2 } as const;

const nota = (codigo: string, dia: 1 | 2, extra = '') =>
  `Questão ${codigo}. Transcrita do caderno oficial da Fuvest (2ª fase, ${dia}º dia).${extra ? ` ${extra}` : ''} A resposta-modelo é do CRIVO, conferida com as abordagens esperadas publicadas pela banca.`;

export const fuvest2023Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_fuvest_2023_p01', topicId: 'por_texto',
    topic: 'Anúncio do Greenpeace — raízes, passado e futuro; a ambiguidade de "suas"',
    prompt: 'Considere a peça publicitária. [Anúncio do Greenpeace: uma grande árvore frondosa, isolada num campo, sob céu escuro; abaixo da linha do chão, aparecem as raízes, tão grandes e ramificadas quanto a copa. Num quadro verde, o texto: "Elas são seu passado e sua única esperança de futuro. PRESERVE SUAS RAÍZES."]',
    subItems: [
      { letter: 'a', prompt: 'Explique como imagem e texto reforçam a relação entre passado e futuro expressa na peça publicitária.' },
      { letter: 'b', prompt: 'Tomando como referência o pronome possessivo "suas", em que consiste a ambiguidade do texto publicitário?' },
    ],
    modelAnswer: [
      'Item a: a imagem mostra raízes profundas e ramificadas, formadas ao longo de muitos anos, que sustentam a árvore e a mantêm viva: o passado é a base do que existe e do que vai existir. O texto diz o mesmo — as raízes "são seu passado e sua única esperança de futuro" — e o imperativo "preserve" pede que o leitor cuide desse passado (a natureza) para garantir o futuro. Imagem e palavra convergem: sem raízes preservadas, não há árvore amanhã.',
      'Item b: "suas" pode se referir às raízes da árvore ou às raízes do próprio leitor ("você"), isto é, à sua origem e à espécie humana. A ambiguidade é proposital: preservar a natureza é preservar a si mesmo, porque o ser humano e a natureza dependem um do outro para sobreviver.',
    ],
    suggestedMinutes: 10,
    note: nota('01', 1, 'O anúncio não foi reproduzido; o colchete descreve a imagem e transcreve o texto.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2023_p02', topicId: 'por_sintaxe',
    topic: 'O artista como ofício (Sarah Thornton) — ironia e conectivos aditivos',
    prompt: '"Artistas não fazem arte apenas. Artistas criam e preservam mitos que tornam suas obras influentes. Enquanto os pintores do século XIX enfrentavam questões de credibilidade, Marcel Duchamp, o avô da arte contemporânea, fez da crença sua preocupação artística central. Em 1917, ele declarou que um mictório suspenso era uma obra de arte intitulada Fonte. Ao fazer isso, atribuiu aos artistas em geral um poder quase divino de designar qualquer coisa que quisessem como arte. Não é fácil defender esse tipo de autoridade, mas é essencial para um artista que deseja obter sucesso. Numa esfera na qual tudo pode ser arte, não existe nenhuma medida objetiva de qualidade, de modo que o artista ambicioso deve estabelecer seus próprios padrões de excelência. A construção de padrões exige não apenas uma imensa autoconfiança, mas também a convicção dos outros. Como deidades competitivas, os artistas precisam hoje agir de modo a conquistar um séquito fiel. Ironicamente, ser artista é um ofício." (Sarah Thornton, O que é um artista?, 2015, adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Considerando o sentido de "arte" e de "artista" no texto, explique por que, ironicamente, ser artista é um ofício.' },
      { letter: 'b', prompt: '"A construção de padrões exige não apenas uma imensa autoconfiança, mas também a convicção dos outros". Identifique os elementos coesivos do período transcrito e explique que ideia transmitem no texto.' },
    ],
    modelAnswer: [
      'Item a: no texto, o artista não só faz obras: depois de Duchamp, ele tem o poder quase divino de designar o que é arte, e como não há medida objetiva de qualidade, precisa criar os próprios padrões e convencer os outros a aceitá-los. Isso exige trabalho constante de construir mitos e "conquistar um séquito fiel", como quem conquista clientela. A ironia: o artista, visto como gênio inspirado e quase divino, depende de uma atividade prática e contínua de persuasão — um ofício, como qualquer outro.',
      'Item b: os elementos coesivos são a correlação "não apenas... mas também". Ela soma dois requisitos (complementos de "exige"): a autoconfiança do artista e a convicção do público. A ideia é de adição com ênfase no segundo termo: não basta o artista acreditar em si, os outros precisam acreditar também.',
    ],
    suggestedMinutes: 10,
    note: nota('02', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2023_p03', topicId: 'por_texto',
    topic: 'Paulo Freire — "educação bancária" e a anáfora de "já não"',
    prompt: '"Se os homens são estes seres da busca e se sua vocação ontológica é humanizar-se, podem, cedo ou tarde, perceber a contradição em que a \'educação bancária\' pretende mantê-los e engajar-se na luta por sua libertação. Um educador humanista, revolucionário, não há de esperar esta possibilidade. Sua ação, identificando-se, desde logo, com a dos educandos, deve orientar-se no sentido da humanização de ambos. Do pensar autêntico e não no sentido de doação, da entrega do saber. Sua ação deve estar infundida da profunda crença nos homens. Crença no seu poder criador. Isto tudo exige dele que seja um companheiro dos educandos, em suas relações com estes. A educação bancária, em cuja prática se dá a inconciliação educador-educandos, rechaça este companheirismo. E é lógico que seja assim.\nNo momento em que o educador bancário vivesse a superação da contradição já não seria bancário. Já não faria depósitos. Já não tentaria domesticar. Já não prescreveria. Saber com os educandos, enquanto estes soubessem com ele, seria sua tarefa. Já não estaria a serviço da desumanização. A serviço da opressão, mas a serviço da libertação." (Paulo Freire, Pedagogia do oprimido, adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Explique o sentido da expressão "educação bancária", levando em conta a transferência da palavra "bancária" do campo das finanças para o da educação.' },
      { letter: 'b', prompt: 'Como a repetição de "já não" contribui para a construção do sentido do último parágrafo do texto?' },
    ],
    modelAnswer: [
      'Item a: "bancária" leva para a escola a imagem do depósito em conta: o professor "deposita" o saber no aluno, tratado como recipiente vazio, sem considerar o que ele já sabe e sem diálogo. A metáfora critica uma educação transmissiva e autoritária — e, por extensão, a lógica econômica que ela reproduz —, como se vê em "já não faria depósitos".',
      'Item b: a anáfora de "já não" (já não seria bancário, já não faria depósitos, já não tentaria domesticar, já não prescreveria, já não estaria a serviço da desumanização) nega, uma a uma, as práticas do educador bancário e marca a ruptura com elas. A repetição dá ênfase e ritmo à superação: o educador que se torna companheiro dos educandos deixa para trás, por inteiro, a educação que oprime.',
    ],
    suggestedMinutes: 10,
    note: nota('03', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2023_p04', topicId: 'por_texto',
    topic: 'Charge "Infográfico: desigualdade de renda" e o símbolo de "frágil"',
    prompt: '[Texto 1: charge de Jean Galvão com o título "Infográfico: desigualdade de renda no Brasil". Em vez de um gráfico, há duas pilhas lado a lado. A da esquerda é uma torre alta de notas de dinheiro, com um homem de terno, gravata e charuto, sorridente, sentado no topo. A da direita é uma pilha baixa de papelão desmontado, com um homem magro, só de bermuda, de expressão triste, em cima; no papelão aparece o símbolo de "frágil" (uma taça), e há lixo espalhado no chão. Texto 2: etiqueta de transporte com duas mãos em concha segurando uma caixa e os dizeres "CUIDADO FRÁGIL".]',
    subItems: [
      { letter: 'a', prompt: 'Em que consiste a ironia da imagem do texto 1 quando associada ao uso do termo "infográfico"?' },
      { letter: 'b', prompt: 'Considerando a crítica veiculada pela charge, assinale a relação entre o texto 2 e o símbolo de "frágil" impresso na imagem do papelão do texto 1.' },
    ],
    modelAnswer: [
      'Item a: o termo "infográfico" faz esperar números e gráficos de barras sobre a desigualdade; em vez disso, a charge mostra a própria desigualdade, com pessoas: as "barras" são uma montanha de dinheiro com um homem rico no alto e um monte de papelão com um homem pobre, provavelmente em situação de rua. A ironia é que o "dado" não é abstrato: é a distância concreta entre duas vidas.',
      'Item b: no texto 1, o símbolo de "frágil" está no papelão em que o pobre vive, e acaba se referindo a ele: a pessoa frágil, vulnerável, abandonada. O texto 2 mostra o que "frágil" deveria significar — cuidado, mãos que protegem o que pode quebrar. A relação é de contraste: o que é frágil deveria ser protegido, mas, na charge, o mais frágil está desamparado, enquanto o rico está seguro no topo.',
    ],
    suggestedMinutes: 10,
    note: nota('04', 1, 'A charge e a etiqueta não foram reproduzidas; o colchete as descreve.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2023_p05', topicId: 'por_texto',
    topic: 'Criolo, "Ainda há tempo" — versos de esperança e antíteses',
    prompt: '"Cê quer saber? Então, vou te falar / Por que as pessoas sadias adoecem? / Bem alimentadas, ou não / Por que perecem? / Tudo está guardado na mente / O que você quer nem sempre condiz com o que outro sente / Eu tô falando é de atenção que dá colo ao coração / E faz marmanjo chorar / Se faltar um simples sorriso, às vezes, um olhar / Que se vem da pessoa errada, não conta / Amizade é importante, mas o amor escancara a tampa / E o que te faz feliz também provoca dor / A cadência do surdo no coro que se forjou / E aliás, cá pra nós, até o mais desandado / Dá um tempo na função, quando percebe que é amado / E as pessoas se olham e não se falam / Se esbarram na rua e se maltratam / Usam a desculpa de que nem Cristo agradou / Falô! Cê vai querer mesmo se comparar com o Senhor? / As pessoas não são más, elas só estão perdidas / Ainda há tempo" (Criolo, "Ainda há tempo", 2016.)',
    subItems: [
      { letter: 'a', prompt: 'Transcreva dois versos da letra da canção que corroboram o título "Ainda há tempo".' },
      { letter: 'b', prompt: 'A letra da canção se constrói a partir de ideias antitéticas. Identifique e explique duas delas.' },
    ],
    modelAnswer: [
      'Item a: "E aliás, cá pra nós, até o mais desandado / Dá um tempo na função, quando percebe que é amado" — até quem se perdeu muda ao se sentir amado. Também servem: "As pessoas não são más, elas só estão perdidas" e o próprio "Ainda há tempo".',
      'Item b: duas entre — sadias × adoecem; bem alimentadas × perecem (vida e morte); o que você quer × o que o outro sente; o que faz feliz × provoca dor; as pessoas se olham × não se falam. As antíteses mostram que cada lado negativo tem um oposto possível: o mesmo amor que dói faz o "desandado" mudar. Daí a mensagem de que as pessoas podem se transformar — ainda há tempo.',
    ],
    suggestedMinutes: 10,
    note: nota('05', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2023_p06', topicId: 'por_sintaxe',
    topic: 'Biografia e IHGB (Lilia Schwarcz) — "jogo de dominó" e vírgulas de adjunto intercalado',
    prompt: '"A história do gênero biografia nasceu de tal maneira colada à historiografia do XIX que, a princípio, nem ao menos recebeu nome ou alcunha. Afinal, ele resumia a própria disciplina. O modelo dessa forma de fazer história era aquele que consagrava ao profissional a capacidade de enaltecer e engrandecer aquele que seria biografado. Histórias de reis, príncipes, senadores e governantes eram as mais recomendadas, para todo aquele que quisesse dignificar seu personagem, mas também sua pátria e nacionalidade. No Brasil, o gênero foi amplamente praticado pelo Instituto Histórico e Geográfico que nasceu voltado ao enaltecimento do Império. Só se faziam estudos de grandes vultos, assim como era prática do estabelecimento fazer biografia dos \'outros próceros\' e dos da \'casa\'. Assim, ao lado das trajetórias de reis, rainhas, governadores gerais, literatos de fama, realizavam-se, no dia a dia da instituição, relatos biográficos sobre os sócios locais. Não por coincidência media-se a importância do associado, a partir da pessoa que realizava sua biografia. Isto é, quando um dos sócios falecia, dizia a regra local que era preciso realizar uma peça biográfica que seria impressa nas páginas da revista do estabelecimento. É muito fácil entender a economia interna da instituição que costumava avaliar a relevância do homenageado a partir da projeção e proeminência daquele que redigia a homenagem, a qual também era dirigida à instituição e à própria nação, como num jogo de dominó." (Lilia Moritz Schwarcz, "Biografia como gênero e problema", 2013, adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Tendo em vista as informações sobre o gênero "biografia", explique o sentido da expressão "jogo de dominó" no texto.' },
      { letter: 'b', prompt: 'Considerando a função sintática da locução "a princípio" e da oração "quando um dos sócios falecia", justifique a utilização das vírgulas.' },
    ],
    modelAnswer: [
      'Item a: no dominó, cada peça se encaixa na anterior e passa adiante. No IHGB, a biografia ligava em cadeia o biografado, quem a escrevia, a instituição e a nação: o prestígio do autor dava importância ao homenageado, e a homenagem engrandecia também o instituto e o Império. Enaltecer um era enaltecer todos os outros elos.',
      'Item b: as duas são adjuntos adverbiais de tempo — "a princípio" uma locução, "quando um dos sócios falecia" uma oração subordinada adverbial temporal. Ambas aparecem deslocadas, intercaladas no período, fora da ordem direta: por isso vêm isoladas por vírgulas. A oração, por vir anteposta à principal ("dizia a regra local..."), leva vírgula depois dela.',
    ],
    suggestedMinutes: 10,
    note: nota('06', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2023_p07', topicId: 'por_lit_classica_barroca',
    topic: 'Gregório de Matos, "Pequei, Senhor" — clemência divina e silogismo',
    prompt: '"Pequei, Senhor; mas não porque hei pecado, / Da vossa alta clemência me despido; / Porque, quanto mais tenho delinquido, / Vos tenho a perdoar mais empenhado. // Se basta a vos irar tanto pecado, / A abrandar-vos sobeja um só gemido: / Que a mesma culpa, que vos há ofendido, / Vos tem para o perdão lisonjeado. // Se uma ovelha perdida e já cobrada, / Glória tal e prazer tão repentino / Vos deu, como afirmais na sacra história, // Eu sou, Senhor, a ovelha desgarrada, / Cobrai-a; e não queirais, pastor divino, / Perder na vossa ovelha a vossa glória." (Gregório de Matos.)\n\nNeste conhecido soneto de Gregório de Matos, o eu lírico, visando ao convencimento de seu interlocutor, se vale de um rebaixamento retórico com relação a Deus.',
    subItems: [
      { letter: 'a', prompt: 'Para qual atributo divino o eu lírico apela nos quartetos? Justifique, com base no texto, a sua resposta.' },
      { letter: 'b', prompt: 'Ao se dirigir a Deus, o argumento do qual o eu lírico lança mão se apresenta em forma de silogismo, ou seja, um raciocínio estruturado a partir de duas premissas, com base nas quais se deduz uma conclusão. Descreva, com as suas palavras, as premissas e a conclusão presentes nos tercetos do poema.' },
    ],
    modelAnswer: [
      'Item a: à clemência, a bondade de Deus em perdoar ("Da vossa alta clemência me despido"). O eu lírico admite os pecados, mas diz que não perde a confiança no perdão; ao contrário, quanto mais peca, mais Deus fica "empenhado" em perdoar, e se é preciso muito pecado para irritá-lo, basta "um só gemido" para abrandá-lo.',
      'Item b: primeira premissa — recuperar uma ovelha perdida deu a Deus glória e prazer, como diz a Escritura (a parábola da ovelha perdida). Segunda premissa — o eu lírico é a ovelha desgarrada. Conclusão — logo, Deus deve recuperá-lo (perdoá-lo), para não perder a própria glória. O rebaixamento é retórico: o pecador se humilha, mas, no argumento, quem tem a perder é Deus.',
    ],
    suggestedMinutes: 12,
    note: nota('07', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2023_p08', topicId: 'por_lit_modernismo',
    topic: 'Romanceiro da Inconfidência, "Romance LIX" — ambição, injustiça, covardia',
    prompt: '"Ambição gera injustiça. / Injustiça, covardia. / Dos heróis martirizados / nunca se esquece a agonia. / Por horror ao sofrimento, / ao valor se renuncia. // E, à sombra de exemplos graves, / nascem gerações opressas. / Quem se mata em sonho, esforço, / mistérios, vigílias, pressas? / Quem confia nos amigos? / Quem acredita em promessas? // Que tempos medonhos chegam, / depois de tão dura prova? / Quem vai saber, no futuro, / o que se aprova ou reprova? / De que alma é que vai ser feita / essa humanidade nova?" (Cecília Meireles, trecho final do "Romance LIX ou Da Reflexão dos Justos", de Romanceiro da Inconfidência.)',
    subItems: [
      { letter: 'a', prompt: 'Como se articula a sequência ambição, injustiça e covardia — formada no poema — com o episódio fatal de Tiradentes?' },
      { letter: 'b', prompt: 'A voz lírica interroga quais serão as consequências dos acontecimentos bárbaros da história sobre as novas gerações. Por que essa é uma reflexão dos justos?' },
    ],
    modelAnswer: [
      'Item a: os três termos encadeiam causa, ação e consequência da morte de Tiradentes. A ambição pelo ouro move tanto a conjuração quanto a repressão da Metrópole (a derrama, o quinto); a injustiça é o processo que escolhe um só condenado e o executa publicamente, como exemplo; a covardia é o efeito dessa pena exemplar: por medo do mesmo castigo, os outros se calam, renunciam ao valor e até delatam.',
      'Item b: porque a voz lírica olha o passado do lado de quem não aceita a barbárie: pergunta que gerações nascerão "opressas" à sombra desse exemplo — sem confiar em amigos nem em promessas, sem lutar por sonhos. Medir o estrago da violência no futuro é já recusar a covardia que ela impõe; por isso a reflexão é dos justos, e não dos algozes ou dos acomodados.',
    ],
    suggestedMinutes: 12,
    note: nota('08', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2023_p09', topicId: 'por_lit_modernismo',
    topic: '"Campo Geral" (Guimarães Rosa) — o critério do Pai e a miopia de Miguilim',
    prompt: '"No dia em que Luisaltino não foi trabalhar na roça – disse que estava perrengue – Pai teve uma hora em que quis conversar com Miguilim. Drelina, a Chica e Tomezinho tinham trazido o almoço e voltaram para casa. Pai fez um cigarro, e falou do feijão-das-águas, e de quantos carros de milho que podia vender para seo Braz do Bião. Perguntou. Mas Miguilim não sabia responder, não achou jeito, cabeça dele não dava para esses assuntos. Pai fechou a cara. Pai disse: \'Vigia, Miguilim: ali!\' Miguilim olhou e não respondeu. Não estava vendo. Era uma plantação brotando da terra, lá adiante, mas direito ele não estava enxergando. Pai calou a boca, muitas vezes. Mas, de noite, em casa, mesmo na frente de Miguilim, pai disse à Mãe que ele não prestava, que menino bom era o Dito, que Deus tinha levado para si, era muito melhor tivesse levado Miguilim em vez d\'o Dito." (Guimarães Rosa, "Campo Geral", Manuelzão e Miguilim.)',
    subItems: [
      { letter: 'a', prompt: 'No trecho, o Pai diz preferir Dito a Miguilim. Reescreva "pai disse à Mãe que ele não ______, que menino ______ era o Dito", substituindo os termos originais ("prestava" e "bom") por outro verbo e outro adjetivo, respectivamente, que salientem o mesmo critério de valor do Pai a respeito dos filhos.' },
      { letter: 'b', prompt: 'Reproduza uma frase do trecho que apresente uma característica de Miguilim, a qual será enfocada, em tom esperançoso, no arremate da narrativa. Em seguida, justifique a sua escolha.' },
    ],
    modelAnswer: [
      'Item a: "pai disse à Mãe que ele não servia (valia, ajudava), que menino útil (produtivo, trabalhador) era o Dito". O critério do Pai é o da utilidade no trabalho da roça, não o moral: por isso adjetivos como "honesto" ou "bondoso" não servem.',
      'Item b: "Não estava vendo." (ou "mas direito ele não estava enxergando"). Miguilim não vê bem, e o Pai entende isso como desinteresse ou incapacidade. No fim da novela, o doutor José Lourenço percebe que o menino aperta os olhos e diagnostica a miopia; ao pôr os óculos, Miguilim vê o mundo nítido pela primeira vez, maravilhado — o defeito tomado como falta de valor era só "vista curta".',
    ],
    suggestedMinutes: 12,
    note: nota('09', 1, 'Na prova, as lacunas do item (a) vinham na folha de respostas; o enunciado traz a frase a completar.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2023_p10', topicId: 'por_lit_modernismo',
    topic: 'Drummond, Mário de Andrade e a "Canção do exílio" — nacionalismo e ironia',
    prompt: 'I. "(...) No Minha terra tem palmeiras, nome admirabilíssimo que eu invejo, há poemas excelentes e muita coisa boa. Mas como você ainda está muito inteligente de cabeça pra cair no lirismo, repare que há muita coisa que é contada com memória em vez de vivida com sensação evocada. Disso um tal ou qual elemento prosaico que diminui a variedade do verso livre porque o confunde com a prosa. Todos nós temos isso." (Mário de Andrade, carta de 1924 a Carlos Drummond de Andrade.)\n\nII. "Canção do exílio": "Minha terra tem palmeiras, / Onde canta o Sabiá; / As aves, que aqui gorjeiam, / Não gorjeiam como lá. / (...) / Não permita Deus que eu morra, / Sem que eu volte para lá; / Sem que disfrute os primores / Que não encontro por cá; / Sem qu\'inda aviste as palmeiras, / Onde canta o Sabiá." (Gonçalves Dias, Primeiros cantos.)\n\nIII. "Europa, França e Bahia": "Meus olhos brasileiros sonhando exotismos. / Paris. A torre Eiffel alastrada de antenas como um caranguejo. / Os cais bolorentos de livros judeus / e a água suja do Sena escorrendo sabedoria. / (...) / Meus olhos brasileiros se enjoam da Europa. / (...) / Chega! / Meus olhos brasileiros se fecham saudosos. / Minha boca procura a \'Canção do exílio\'. / Como era mesmo a \'Canção do exílio\'? / Eu tão esquecido de minha terra... / Ai terra que tem palmeiras / onde canta o sabiá!" (Carlos Drummond de Andrade, Alguma poesia.)',
    subItems: [
      { letter: 'a', prompt: 'Embora tivesse grande respeito pelas ideias de Mário de Andrade, Drummond não aderiu sem reservas ao nacionalismo literário do amigo. Isso pode explicar a troca do título do livro Minha terra tem palmeiras por Alguma poesia? Comente a sua resposta.' },
      { letter: 'b', prompt: 'De acordo com Mário de Andrade, o senso crítico afasta Drummond da poesia mais sentimental. A partir dessa nota, analise a diferença entre a visão romântica da "Canção do exílio" e a visão moderna de "Europa, França e Bahia".' },
    ],
    modelAnswer: [
      'Item a: sim. Mário defendia um projeto nacionalista, de pesquisa das fontes populares e brasileiras, e por isso se entusiasmou com o título tirado de Gonçalves Dias, que exalta a natureza tropical. Drummond, voltado para a própria subjetividade dramática e desconfiado de entusiasmos, se afasta desse programa: "Minha terra tem palmeiras" soaria, no caso dele, irônico ou postiço. "Alguma poesia", título modesto e sem bandeira, marca essa reserva.',
      'Item b: a "Canção do exílio" é romântica: o exilado, comovido, opõe o "lá" exuberante da pátria ao "cá" sem encanto, numa saudade idealizada da terra. Drummond, com o senso crítico que Mário aponta, ironiza o lugar-comum: o eu "sonha exotismos" na Europa, enjoa dela, procura a "Canção do exílio" e já não se lembra dela direito ("Como era mesmo...?"). O nacionalismo vira memória vaga e paródia; a pátria idealizada é uma construção literária, não um sentimento vivido.',
    ],
    suggestedMinutes: 15,
    note: nota('10', 1, 'Os poemas, em duas colunas na prova, foram transcritos em sequência.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2023_g01', topicId: 'geo_climatologia_socioambiental', subject: 'Geografia',
    topic: 'Microplásticos — fontes, acúmulo nos ambientes aquáticos e redução',
    prompt: '"Da fossa das Marianas, no oceano Pacífico, aos Alpes; das praias de Fernando de Noronha às grandes metrópoles, os microplásticos estão em toda parte, em geral sem serem vistos. Como tema de estudo é algo relativamente novo e ganhou impulso somente neste século, com mais força nos últimos anos." (Revista Pesquisa Fapesp, adaptado.)\n\nBaseado no texto e em seus conhecimentos sobre os microplásticos, responda:',
    subItems: [
      { letter: 'a', prompt: 'Cite uma fonte de liberação dos microplásticos.' },
      { letter: 'b', prompt: 'Indique e explique em quais ambientes ocorre a maior concentração de microplásticos no planeta.' },
      { letter: 'c', prompt: 'Indique duas estratégias que podem ser adotadas pela população para reduzir a produção de microplásticos.' },
    ],
    modelAnswer: [
      'Item a: uma entre — o desgaste de pneus; a lavagem de roupas sintéticas (poliéster, náilon, acrílico); a fragmentação de embalagens, sacolas e garrafas descartadas; microesferas de cosméticos e produtos de higiene; redes e linhas de pesca; pellets da indústria plástica.',
      'Item b: nos ambientes aquáticos — rios, lagos, oceanos, praias, manguezais e o fundo marinho (fossas e cânions). O plástico descartado de forma inadequada é levado pela chuva e pelos esgotos até os rios, que deságuam no mar; ali se fragmenta pela ação do sol e das ondas, não se decompõe e se acumula, inclusive nas grandes profundidades.',
      'Item c: duas entre — reduzir o consumo de plástico descartável; reutilizar e reciclar, com descarte seletivo; trocar plástico por vidro, metal, papel ou materiais biodegradáveis; preferir roupas de fibras naturais; evitar cosméticos com microesferas; cobrar do poder público leis contra plásticos de uso único.',
    ],
    suggestedMinutes: 15,
    note: nota('G01', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2023_g02', topicId: 'geo_economica_brasil', subject: 'Geografia',
    topic: 'Segurança e insegurança alimentar no Brasil (2004–2022)',
    prompt: '[Gráfico "Tendência da segurança e insegurança alimentar no Brasil — Escala Brasileira de Insegurança Alimentar (2004 a 2022)", com dados da PNAD (2004, 2009, 2013), da POF (2018) e dos inquéritos Vigisan (2020 e 2021/2022), em %:\n• Segurança alimentar: 64,8 (2004); 69,6 (2009); 77,1 (2013); 63,3 (2018); 44,8 (2020); 41,3 (2021/22).\n• Insegurança leve: 13,8; 15,8; 12,6; 20,7; 34,7; 28,0.\n• Insegurança moderada: 12,0; 8,0; 6,1; 10,1; 11,5; 15,5.\n• Insegurança grave: 9,5; 6,6; 4,2; 5,8; 9,0; 15,2.]\n\nA partir dos seus conhecimentos sobre o tema,',
    subItems: [
      { letter: 'a', prompt: 'Conceitue Segurança Alimentar.' },
      { letter: 'b', prompt: 'Explique duas medidas socioeconômicas que poderiam ser adotadas para ampliar a segurança alimentar no Brasil.' },
      { letter: 'c', prompt: 'Explique a tendência da Segurança Alimentar no Brasil entre 2004 e 2022, indicando uma causa para o aumento da Insegurança Alimentar grave a partir de 2013.' },
    ],
    modelAnswer: [
      'Item a: é o acesso regular e permanente de todas as pessoas a alimentos de qualidade, em quantidade suficiente e com valor nutricional adequado, sem comprometer outras necessidades básicas, produzidos de forma sustentável.',
      'Item b: duas entre, explicadas — programas de transferência de renda, para que as famílias possam comprar comida; fomento à agricultura familiar (crédito, assistência técnica, compras públicas), que produz a maior parte dos alimentos da cesta básica; reforma agrária; alimentação escolar universal e de qualidade; isenção de impostos sobre a cesta básica; combate ao desperdício; políticas de geração de emprego e valorização do salário.',
      'Item c: a segurança alimentar cresceu de 2004 a 2013 (de 64,8% para 77,1%) e a insegurança grave caiu para 4,2%; depois, a tendência se inverteu: a segurança caiu para 41,3% em 2021/22 e a insegurança grave subiu para 15,2%. Causas, uma entre: a crise econômica e o desemprego a partir de 2014–2015; o enfraquecimento de programas de renda e de apoio à agricultura familiar; a inflação dos alimentos; a pandemia de covid-19, que ampliou desemprego e pobreza.',
    ],
    suggestedMinutes: 15,
    note: nota('G02', 2, 'O gráfico não foi reproduzido; o colchete traz os valores impressos nele.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2023_g03', topicId: 'geo_hidrogeografia', subject: 'Geografia',
    topic: 'Enchente no Paquistão (2022) — monções, degelo e planície fluvial',
    prompt: 'Observe as imagens relativas a uma grande inundação que atingiu o Paquistão a aproximadamente 1000 km da cadeia montanhosa do Himalaia, em agosto de 2022. [Duas imagens de satélite da NASA (Earth Observatory) da mesma área do vale do Indo, perto do mar Arábico, em 04/08/2022 e 24/08/2022. Na primeira, o rio principal e afluentes correm em leitos sinuosos, com meandros, numa planície extensa; na segunda, a água cobre uma enorme faixa da planície, formando um grande lago, sobretudo nas áreas de meandros e terrenos planos.]',
    subItems: [
      { letter: 'a', prompt: 'Indique o principal regime climático associado à inundação de tal magnitude.' },
      { letter: 'b', prompt: 'Cite e explique outra causa que pode estar associada a essa grande inundação no Paquistão.' },
      { letter: 'c', prompt: 'A partir das imagens de satélite, indique e explique uma das características da paisagem que permitem apontar que a área destacada é suscetível à inundação.' },
    ],
    modelAnswer: [
      'Item a: o regime de monções (chuvas de monção de verão), quando os ventos úmidos do oceano Índico avançam sobre o continente e despejam chuvas torrenciais.',
      'Item b: o derretimento acelerado das geleiras do Himalaia e do Karakoram, intensificado pelo aquecimento global, que aumenta a vazão dos rios que descem para a planície (também valem: chuvas acima do normal associadas às mudanças climáticas; desmatamento e ocupação das várzeas).',
      'Item c: a planície fluvial extensa e plana, com rios meandrantes e meandros abandonados: terreno baixo, de várzea, que naturalmente recebe o transbordamento dos rios. As imagens mostram a água ocupando justamente essas áreas planas e de meandros, formando grandes lagos.',
    ],
    suggestedMinutes: 15,
    note: nota('G03', 2, 'As imagens de satélite não foram reproduzidas; o colchete descreve o que mostram.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2023_g04', topicId: 'geo_cartografia', subject: 'Geografia',
    topic: 'Projeção de Mercator — contexto, distorção de áreas e outras projeções',
    prompt: '"UM PLANETA SEM DISTORÇÕES: FÍSICOS PROPÕEM A ADOÇÃO DE UM NOVO MAPA-MÚNDI — O astrofísico Richard Gott, o matemático Robert Vanderbei e o cosmólogo David Goldberg chegaram ao conceito do disco aberto, mostrado abaixo, com o intuito de corrigir os equívocos do modelo usado da mesma forma há mais de quatro séculos, baseado na projeção de Mercator." (Revista Veja, 05/03/2021, adaptado.) [A reportagem mostra o mapa em dois discos, um para cada hemisfério, com cidades como Los Angeles, Nova York, Cidade do México, Rio de Janeiro, São Paulo e Buenos Aires.]\n\nA notícia faz alusão às distorções produzidas pela projeção de Mercator. A partir dos seus conhecimentos sobre cartografia,',
    subItems: [
      { letter: 'a', prompt: 'Cite o contexto no qual foi proposta a projeção de Mercator.' },
      { letter: 'b', prompt: 'Cite e explique uma dessas distorções que podem ser evitadas pela projeção apresentada na reportagem.' },
      { letter: 'c', prompt: 'Indique e explique outra projeção cartográfica que apresenta distorção diferente daquela encontrada na projeção de Mercator.' },
    ],
    modelAnswer: [
      'Item a: o século XVI (1569), no contexto das Grandes Navegações, do mercantilismo e da formação do sistema colonial europeu: um mapa para a navegação, em que as rotas de rumo constante aparecem como linhas retas.',
      'Item b: a distorção das áreas nas altas latitudes. Mercator é cilíndrica e conforme (preserva ângulos e formas locais), mas amplia as áreas à medida que se afasta do Equador: a Groenlândia parece do tamanho da África, que é cerca de 14 vezes maior, e a Antártida, o norte do Canadá, da Europa e da Ásia ficam exagerados. O disco aberto reduz esse exagero.',
      'Item c: uma, explicada — Gall-Peters: cilíndrica equivalente, preserva a proporção das áreas mas deforma as formas, alongando os continentes perto do Equador; Robinson: pseudocilíndrica e afilática, não preserva nem formas nem áreas, mas distribui as distorções para dar uma visão equilibrada; cônica: preserva melhor as áreas próximas ao paralelo de contato, distorcendo as afastadas; azimutal (plana): exata no ponto central, com distorção crescente para as bordas.',
    ],
    suggestedMinutes: 15,
    note: nota('G04', 2, 'O mapa da reportagem não foi reproduzido; o colchete o descreve.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2023_h01', topicId: 'his_brasil_imperio', subject: 'História',
    topic: 'Independências do Brasil e do Uruguai na pintura — Pedro Américo e Blanes',
    prompt: '[A prova reproduz duas telas: "Independência ou morte", de Pedro Américo (1888), com D. Pedro a cavalo, em uniforme de gala, erguendo a espada no alto de uma colina, cercado pela guarda montada; e "El Juramento de los treinta y tres orientales", de Juan Manuel Blanes (entre 1875 e 1878), com um grupo de homens a pé, de roupas simples, erguendo os braços num juramento sobre uma praia plana.]\n\n"O quadro Independência ou Morte retrata o momento em que D. Pedro levanta a espada e proclama a independência do Brasil. Saliento, nessa obra, a pompa em sua composição que sobressai em todos os detalhes. Além disso, note-se que a luz esplendorosa que ilumina os personagens vem do alto, do céu.\nA tela do maçom Blanes representa o juramento de 33 homens que, em 25 de agosto de 1825, deram início à reconquista militar da Província Oriental [que] culminou com a independência nacional uruguaia. Enfatizo nesta pintura que os homens pisam num terreno plano e usam roupas comuns. Uma forte luz, que brota da terra, os ilumina, mostrando sua força e determinação interiores.\nAssim, Pedro Américo revestiu seu tema com grandeza, ressaltando as aparências exteriores. De outra parte, o uruguaio salienta as virtudes que vinham de dentro dos heróis, fazendo dos trajes apenas acessórios menores que não ofuscam a magnitude da cena histórica. Na minha visão, as escolhas pictóricas de Pedro Américo estão relacionadas ao imaginário simbólico da monarquia e as de Blanes foram inspiradas pelo ideário republicano. São as afinidades políticas que nos fazem entender as concepções diferentes dos dois pintores sobre o mesmo tema da independência." (Maria Ligia C. Prado, Nossa América, n. 59, 2022, adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Como, no tema da tela pintada por Blanes, se articulam as histórias do Brasil e do Uruguai?' },
      { letter: 'b', prompt: 'Que elementos corroboram a ideia de pompa na pintura de Pedro Américo e de despojamento na de Blanes? Indique um elemento de cada imagem.' },
      { letter: 'c', prompt: 'Como, na visão da autora, as pinturas se relacionam com os regimes políticos adotados, após as independências, no Brasil e no Uruguai?' },
    ],
    modelAnswer: [
      'Item a: o Uruguai era a Província Cisplatina, anexada ao Brasil (por Portugal em 1821 e mantida pelo Império). O juramento dos "trinta e três orientais", liderados por Juan Antonio Lavalleja em 1825, deu início à luta contra o domínio brasileiro, que levou à Guerra da Cisplatina (1825–1828) e à independência uruguaia. A independência de um país se fez contra o outro.',
      'Item b: pompa em Pedro Américo, um entre — os uniformes de gala e os cavalos; a colina que eleva D. Pedro acima dos demais, criando hierarquia; a luz que desce do céu sobre o príncipe. Despojamento em Blanes, um entre — as roupas comuns; os homens a pé, lado a lado; o terreno plano, que sugere igualdade; a luz que vem da terra, de baixo.',
      'Item c: para a autora, a tela de Pedro Américo, com a hierarquia, a centralidade de D. Pedro e a luz celeste (poder vindo do alto), expressa o imaginário da monarquia, regime que o Brasil adotou depois da independência. A de Blanes, com líderes horizontais, todos protagonistas, e a força vinda deles mesmos, expressa o ideário republicano — o regime adotado pelo Uruguai. As escolhas estéticas traduzem projetos políticos de nação.',
    ],
    suggestedMinutes: 18,
    note: nota('H01', 2, 'As duas telas não foram reproduzidas; o colchete as descreve.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2023_h02', topicId: 'his_moderna_iluminismo', subject: 'História',
    topic: 'Germinal (Zola) — operários, consciência de classe e a promessa da Revolução Francesa',
    prompt: '"Os operários não deviam ser proibidos de pensar. Na época do velho, o mineiro vivia como um animal, enterrado na mina, sem se dar conta do que acontecia. Por isso os ricos podiam chupar o sangue dos operários. Mas esses já estavam acordando. No fundo da terra germinava uma semente, e um belo dia os homens brotariam da terra, um exército de homens que viria restabelecer a justiça. Desde a Revolução Francesa todos os cidadãos não eram considerados iguais?" (Émile Zola, Germinal.)\n\nCom base na leitura do excerto do romance naturalista Germinal publicado na França em 1885,',
    subItems: [
      { letter: 'a', prompt: 'Indique um tema presente no excerto.' },
      { letter: 'b', prompt: 'Cite dois elementos que evidenciem as mudanças em curso na condição dos operários.' },
      { letter: 'c', prompt: 'Exponha duas razões pelas quais a Revolução Francesa é mencionada na denúncia das injustiças.' },
    ],
    modelAnswer: [
      'Item a: um entre — a exploração do trabalho operário (os ricos que "chupam o sangue"); as condições degradantes nas minas; a luta de classes; o despertar da consciência de classe; o movimento operário.',
      'Item b: dois entre — a tomada de consciência dos trabalhadores sobre a própria exploração ("já estavam acordando"); a organização coletiva (o "exército de homens"), com sindicatos e associações; a difusão de ideias socialistas e anarquistas; as greves, como a que o romance narra.',
      'Item c: duas entre — a Revolução prometeu a igualdade entre os cidadãos ("todos os cidadãos não eram considerados iguais?"), e a menção expõe com ironia que essa promessa não se cumpriu para os operários; a igualdade jurídica liberal convivia com a desigualdade econômica, o que revela a contradição do liberalismo do século XIX; a Revolução serve de precedente legítimo de um povo que se levanta contra a injustiça, inspirando a revolta operária.',
    ],
    suggestedMinutes: 15,
    note: nota('H02', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2023_h03', topicId: 'his_moderna_iluminismo', subject: 'História',
    topic: 'Reino do Congo e Portugal — hierarquia, símbolos de realeza e diplomacia',
    prompt: '[A prova reproduz a gravura "Audiência de portugueses com o rei do Congo, século XVII": o rei, de coroa e cetro, sentado num trono sobre um estrado elevado, diante de uma construção grandiosa semelhante a um castelo; abaixo dele, portugueses descobertos se curvam; nativos fazem reverência; ao fundo, um europeu e um africano se cumprimentam com um aperto de mão.]\n\n"O reino do Congo se formou a partir da mistura, por meio de casamentos, de uma elite tradicional com uma elite nova, descendente dos estrangeiros que vieram do outro lado do rio. Isso ocorreu no início do século XV, e quando os portugueses a ele chegaram (o primeiro contato se deu em 1483), encontraram uma sociedade hierarquizada, com aglomerados populacionais que funcionavam como capitais regionais e uma capital central, na qual o mani Congo, como o obá do Benin e muitos outros chefes de grupos diversos, vivia em construções grandiosas, cercado de suas mulheres e filhos, conselheiros, escravos e ritos." (Marina de Mello e Souza, África e Brasil africano, 2008.)\n\nA partir da leitura da imagem e do texto, responda:',
    subItems: [
      { letter: 'a', prompt: 'De que forma a caracterização do reino do Congo como uma sociedade hierarquizada é representada na imagem?' },
      { letter: 'b', prompt: 'Cite dois elementos da imagem que remetem a símbolos europeus de realeza.' },
      { letter: 'c', prompt: 'Como a imagem representa as relações entre as nações europeias e os reinos africanos no início da Idade Moderna?' },
    ],
    modelAnswer: [
      'Item a: o rei aparece num plano mais alto que todos, sobre o estrado, junto a uma construção grandiosa, e os demais — súditos e visitantes — estão abaixo, reverenciando-o. A disposição espacial traduz a hierarquia descrita no texto.',
      'Item b: dois entre — a coroa; o cetro; o trono; a construção semelhante a um castelo medieval europeu.',
      'Item c: como relações de deferência e negociação entre iguais, não de dominação: os europeus aparecem em plano inferior ao do rei africano, curvando-se diante dele, e o aperto de mão ao fundo sugere acordo e entendimento mútuo. No início da Idade Moderna, Portugal tratava o Congo como reino soberano, com troca de embaixadas e conversão do rei ao cristianismo — antes de o tráfico de escravizados minar essa relação.',
    ],
    suggestedMinutes: 15,
    note: nota('H03', 2, 'A gravura não foi reproduzida; o colchete a descreve.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2023_h04', topicId: 'his_republica_liberal_atual', subject: 'História',
    topic: 'Tropicália — artistas, características e contraste com a canção de protesto e a Jovem Guarda',
    prompt: 'Sobre o movimento cultural denominado Tropicália que se desenvolveu nos anos 1960 associado à era dos Festivais, responda:',
    subItems: [
      { letter: 'a', prompt: 'Cite o nome de um(a) artista ou de uma canção identificada com o movimento.' },
      { letter: 'b', prompt: 'Aponte duas características do movimento.' },
      { letter: 'c', prompt: 'Indique uma diferença da Tropicália em relação às denominadas canções de protesto e outra em relação à Jovem Guarda.' },
    ],
    modelAnswer: [
      'Item a: um entre — Caetano Veloso, Gilberto Gil, Gal Costa, Os Mutantes, Tom Zé, Torquato Neto, Rogério Duprat, Hélio Oiticica; canções como "Tropicália", "Alegria, alegria", "Domingo no parque", "Panis et circenses", "Geleia geral", "É proibido proibir", "Baby".',
      'Item b: duas entre — mistura de elementos da cultura brasileira (inclusive o "brega" e o tradicional) com o rock, a guitarra elétrica e a cultura pop internacional; a antropofagia de Oswald de Andrade como programa (devorar o estrangeiro e o nacional); colagem, paródia e alegoria; performance e provocação nos festivais; linguagem coloquial e referências aos meios de massa.',
      'Item c: em relação à canção de protesto — esta era engajada de forma direta contra a ditadura, nacionalista e menos experimental, recusando a guitarra; a Tropicália fazia crítica alegórica aos costumes e à própria esquerda, experimental e cosmopolita. Em relação à Jovem Guarda — esta seguia o modelo comercial do rock internacional (iê-iê-iê) e ficava alheia à política; a Tropicália usava o pop com intenção crítica e de vanguarda.',
    ],
    suggestedMinutes: 15,
    note: nota('H04', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2023_m01', topicId: 'mat_funcoes', subject: 'Matemática',
    topic: 'Funções afins por partes — tarifas de duas transportadoras',
    prompt: 'Duas empresas de entrega de mercadorias, A e B, são concorrentes. A empresa A cobra R$ 4,00 por quilo da encomenda e mais R$ 30,00 de taxa fixa. Já a tarifa da empresa B é de R$ 6,00 por quilo, sem taxa fixa, para encomendas de até 30 quilos; para encomendas de mais de 30 quilos, a empresa B cobra R$ 2,00 por quilo, mais uma taxa fixa de R$ 120,00.',
    subItems: [
      { letter: 'a', prompt: 'Dê a expressão da função que descreve a tarifa cobrada pela empresa A em termos do peso x da encomenda.' },
      { letter: 'b', prompt: 'Para qual intervalo de pesos é mais barato pedir uma entrega pela empresa A do que pela empresa B?' },
      { letter: 'c', prompt: 'Um cliente solicitou duas encomendas: uma entregue pela empresa A, e outra, pela empresa B, com peso total de 200 quilos. Quais são as possíveis maneiras de distribuir esse peso entre as duas empresas, sabendo que a tarifa de entrega total foi de R$ 850,00?' },
    ],
    modelAnswer: [
      'Item a: f_A(x) = 4x + 30 (x em quilos, tarifa em reais).',
      'Item b: f_B(x) = 6x para 0 < x ≤ 30 e f_B(x) = 2x + 120 para x > 30. Até 30 kg: 4x + 30 < 6x ⟺ x > 15. Acima de 30 kg: 4x + 30 < 2x + 120 ⟺ x < 45. A é mais barata para 15 < x < 45 (em 15 kg e em 45 kg as tarifas empatam).',
      'Item c: seja x o peso enviado por B e 200 − x o enviado por A. Se x ≤ 30: 4(200 − x) + 30 + 6x = 830 + 2x = 850, x = 10. Se x > 30: 4(200 − x) + 30 + 2x + 120 = 950 − 2x = 850, x = 50. Duas possibilidades: A com 190 kg e B com 10 kg, ou A com 150 kg e B com 50 kg.',
    ],
    suggestedMinutes: 15,
    note: nota('M01', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2023_m02', topicId: 'mat_funcoes', subject: 'Matemática',
    topic: 'Função quadrática — coeficientes, área do triângulo e composição com cosseno',
    prompt: 'Considere a, b, c ∈ ℝ e a função f: ℝ → ℝ dada por f(x) = ax² + bx + c. [Para o item (b), a figura mostra uma parábola com concavidade para baixo, de vértice V; A é o ponto do eixo Ox logo abaixo do vértice e B é a maior raiz de f; o triângulo ABV é retângulo em A.]',
    subItems: [
      { letter: 'a', prompt: 'Determine os valores de a, b e c para que f(1) = 1, f(0) = 0 e f(−1) = 1.' },
      { letter: 'b', prompt: 'Para a = −1 e b = 4, determine o valor de c de modo que a área do triângulo ABV da figura seja igual a 32 u.a., onde V é o vértice da parábola representada por f.' },
      { letter: 'c', prompt: 'Considere g: ℝ → ℝ a função dada por g(t) = cos t. Se a = 3 e c = −8, determine para quais valores de b a equação f(g(t)) = 0 possui ao menos uma solução real.' },
    ],
    modelAnswer: [
      'Item a: f(0) = c = 0. f(1) = a + b = 1 e f(−1) = a − b = 1, logo a = 1 e b = 0: f(x) = x².',
      'Item b: f(x) = −x² + 4x + c tem vértice V = (2, 4 + c); A = (2, 0); as raízes são 2 ± √(4 + c), e B = (2 + √(4 + c), 0). Área = (1/2) · AB · AV = (1/2) · √(4 + c) · (4 + c) = (4 + c)^(3/2)/2 = 32, então (4 + c)^(3/2) = 64, 4 + c = 16 e c = 12.',
      'Item c: f(x) = 3x² + bx − 8. Como cos t assume todos os valores de [−1, 1], a equação tem solução se, e só se, f tem raiz em [−1, 1]. O produto das raízes é −8/3 < 0: uma raiz é negativa e a outra positiva, e f(0) = −8 < 0. A raiz negativa está em [−1, 0) ⟺ f(−1) ≥ 0 ⟺ 3 − b − 8 ≥ 0 ⟺ b ≤ −5; a positiva está em (0, 1] ⟺ f(1) ≥ 0 ⟺ b ≥ 5. Resposta: b ≤ −5 ou b ≥ 5, ou seja, |b| ≥ 5.',
    ],
    suggestedMinutes: 18,
    note: nota('M02', 2, 'A figura do item (b) foi descrita no colchete. No item (c), com b = ±5 a raiz vale ±1 e cos t = ±1 tem solução; por isso as desigualdades incluem a igualdade.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2023_m03', topicId: 'mat_combinatoria', subject: 'Matemática',
    topic: 'Contagem de funções — involuções e permutações sem ponto fixo',
    prompt: 'Considerando A = {1, 2, 3, 4} e B = {1, 2, 3, 4, 5, 6}, responda. Note e adote: dizemos que n ∈ B é um ponto fixo de f se f(n) = n.',
    subItems: [
      { letter: 'a', prompt: 'Quantas funções f: A → A (não necessariamente sobrejetoras) existem?' },
      { letter: 'b', prompt: 'Quantas são as funções f: B → B que satisfazem f(f(n)) = n, para todo n ∈ B?' },
      { letter: 'c', prompt: 'Escolhendo aleatoriamente uma função f: B → B bijetora, qual é a probabilidade de f ter ao menos um ponto fixo?' },
    ],
    modelAnswer: [
      'Item a: cada um dos 4 elementos pode ir para qualquer um dos 4: 4⁴ = 256 funções.',
      'Item b: f(f(n)) = n faz de f uma bijeção em que cada elemento é fixo ou troca de lugar com outro (pares). Nenhum par: 1 (a identidade); 1 par: C(6, 2) = 15; 2 pares: C(6, 2) · C(4, 2)/2 = 15 · 6/2 = 45; 3 pares: 6!/(2³ · 3!) = 15. Total: 1 + 15 + 45 + 15 = 76.',
      'Item c: há 6! = 720 bijeções. As sem ponto fixo (desarranjos) são D₆ = 6!·(1 − 1/1! + 1/2! − 1/3! + 1/4! − 1/5! + 1/6!) = 265. Com ao menos um ponto fixo: 720 − 265 = 455. Probabilidade 455/720 = 91/144 ≈ 0,632.',
    ],
    suggestedMinutes: 18,
    note: nota('M03', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2023_m04', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Circunferências tangentes em PG — raio, razão e área sombreada',
    prompt: 'Considere as circunferências C, C₁, C₂, C₃, …, Cₙ, … e a reta s satisfazendo as seguintes propriedades:\n• A circunferência C₁ tem centro (0, 0) e raio r = 4. Os centros das demais circunferências pertencem ao eixo Ox.\n• A circunferência C₂ é tangente a C₁ e a C₃, a circunferência C₃ é tangente a C₂ e a C₄, e assim por diante.\n• A reta s é tangente a cada circunferência Cₙ, para n ≥ 1.\n• O segmento que liga o centro de C₁ ao ponto em que s tangencia C₁ forma um ângulo de 60° com o eixo Ox.\n• A circunferência C é tangente a C₁ no ponto Q = (−4, 0) e passa pelo ponto P = (x_P, 0).\n[Na figura, s corta o eixo Ox no ponto P, à direita; as circunferências C₁, C₂, C₃, … ficam cada vez menores, encaixadas entre s e o eixo, em direção a P; C é a circunferência grande, de diâmetro QP, que contém todas elas. A região sombreada é a parte de C fora das circunferências Cₙ.]',
    subItems: [
      { letter: 'a', prompt: 'Determine o raio da circunferência C.' },
      { letter: 'b', prompt: 'Dado n ≥ 1, determine a razão entre os raios das circunferências consecutivas Cₙ₊₁ e Cₙ.' },
      { letter: 'c', prompt: 'Determine a área da região sombreada na figura.' },
    ],
    modelAnswer: [
      'Item a: no triângulo retângulo formado pelo centro de C₁, o ponto de tangência T e o ponto P (reta s encontra o eixo), o ângulo no centro é 60° e o cateto adjacente é o raio 4: cos 60° = 4/OP, então OP = 8 e P = (8, 0). C tem diâmetro QP = 8 − (−4) = 12, logo raio 6.',
      'Item b: o mesmo raciocínio vale para cada Cₙ, porque todas tangenciam s e têm centro no eixo: a distância do centro de Cₙ a P é rₙ/cos 60° = 2rₙ. Como Cₙ e Cₙ₊₁ são tangentes, a distância entre os centros é rₙ + rₙ₊₁ = 2rₙ − 2rₙ₊₁, então rₙ = 3rₙ₊₁ e rₙ₊₁/rₙ = 1/3.',
      'Item c: área de C = 36π. As áreas das Cₙ formam uma PG de primeiro termo 16π e razão (1/3)² = 1/9; a soma é 16π/(1 − 1/9) = 16π · 9/8 = 18π. Área sombreada = 36π − 18π = 18π u.a.',
    ],
    suggestedMinutes: 20,
    note: nota('M04', 2, 'A figura foi descrita no colchete, a partir do enunciado e da resolução da banca.'),
  },
];

export const FUVEST_2023_DIREITO_IDS = fuvest2023Discursive.map((q) => q.id);
